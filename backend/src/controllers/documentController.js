import Document from '../models/Document.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { uploadToS3, deleteFromS3 } from '../services/s3Service.js';

export const uploadDocument = asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError('File is required', 400);

  const key = `documents/${req.user._id}/${Date.now()}-${req.file.originalname}`;
  const { fileUrl, fileKey } = await uploadToS3(req.file, key);

  const document = await Document.create({
    title: req.body.title || req.file.originalname,
    fileUrl,
    fileKey,
    mimeType: req.file.mimetype,
    uploader: req.user._id,
    sharedWith: req.body.sharedWith ? JSON.parse(req.body.sharedWith) : [],
    status: req.body.status || 'Draft',
  });

  res.status(201).json({ success: true, document });
});

export const getDocuments = asyncHandler(async (req, res) => {
  const documents = await Document.find({
    $or: [{ uploader: req.user._id }, { sharedWith: req.user._id }],
  })
    .populate('uploader', 'name email role')
    .sort({ createdAt: -1 });

  res.json({ success: true, documents });
});

export const getDocumentById = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id).populate('uploader', 'name email role');
  if (!document) throw new AppError('Document not found', 404);

  const canAccess =
    String(document.uploader._id) === String(req.user._id) ||
    document.sharedWith.some((id) => String(id) === String(req.user._id));

  if (!canAccess) throw new AppError('Forbidden', 403);
  res.json({ success: true, document });
});

export const updateDocument = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id);
  if (!document) throw new AppError('Document not found', 404);
  if (String(document.uploader) !== String(req.user._id)) {
    throw new AppError('Forbidden', 403);
  }

  if (req.file) {
    await deleteFromS3(document.fileKey);
    const key = `documents/${req.user._id}/${Date.now()}-${req.file.originalname}`;
    const { fileUrl, fileKey } = await uploadToS3(req.file, key);
    document.fileUrl = fileUrl;
    document.fileKey = fileKey;
    document.mimeType = req.file.mimetype;
    document.version += 1;
  }

  if (req.body.title) document.title = req.body.title;
  if (req.body.status) document.status = req.body.status;
  if (req.body.signatureUrl) {
    document.signatureUrl = req.body.signatureUrl;
    document.status = 'Signed';
  }
  if (req.body.sharedWith) document.sharedWith = JSON.parse(req.body.sharedWith);

  await document.save();
  res.json({ success: true, document });
});

export const deleteDocument = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id);
  if (!document) throw new AppError('Document not found', 404);
  if (String(document.uploader) !== String(req.user._id)) {
    throw new AppError('Forbidden', 403);
  }

  await deleteFromS3(document.fileKey);
  await document.deleteOne();
  res.json({ success: true, message: 'Document deleted' });
});
