import CollaborationRequest from '../models/CollaborationRequest.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const sendRequest = asyncHandler(async (req, res) => {
  const { receiver, message } = req.body;

  const existing = await CollaborationRequest.findOne({
    sender: req.user._id,
    receiver,
    status: 'pending',
  });

  if (existing) {
    throw new AppError('Request already pending', 409);
  }

  const request = await CollaborationRequest.create({
    sender: req.user._id,
    receiver,
    message,
  });

  await request.populate('sender receiver', 'name email role profileImage');
  res.status(201).json({ success: true, request });
});

export const getRequests = asyncHandler(async (req, res) => {
  const requests = await CollaborationRequest.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }],
  })
    .populate('sender receiver', 'name email role profileImage')
    .sort({ createdAt: -1 });

  res.json({ success: true, requests });
});

export const respondToRequest = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const request = await CollaborationRequest.findById(req.params.id);

  if (!request) throw new AppError('Request not found', 404);
  if (String(request.receiver) !== String(req.user._id)) {
    throw new AppError('Forbidden', 403);
  }

  request.status = status;
  await request.save();
  await request.populate('sender receiver', 'name email role profileImage');
  res.json({ success: true, request });
});
