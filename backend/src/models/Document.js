import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    fileUrl: { type: String, required: true },
    fileKey: { type: String },
    mimeType: { type: String },
    uploader: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    version: { type: Number, default: 1 },
    status: {
      type: String,
      enum: ['Draft', 'Shared', 'Signed', 'Archived'],
      default: 'Draft',
    },
    signatureUrl: { type: String, default: '' },
    parentDocument: { type: mongoose.Schema.Types.ObjectId, ref: 'Document' },
    sharedWith: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

export default mongoose.model('Document', documentSchema);
