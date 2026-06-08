import Message from '../models/Message.js';
import User from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const sendMessage = asyncHandler(async (req, res) => {
  const { receiver, content } = req.body;
  const message = await Message.create({
    sender: req.user._id,
    receiver,
    content,
  });

  await message.populate('sender receiver', 'name email role profileImage');
  res.status(201).json({ success: true, message });
});

export const getConversation = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const messages = await Message.find({
    $or: [
      { sender: req.user._id, receiver: userId },
      { sender: userId, receiver: req.user._id },
    ],
  })
    .populate('sender receiver', 'name email role profileImage')
    .sort({ createdAt: 1 });

  await Message.updateMany(
    { sender: userId, receiver: req.user._id, isRead: false },
    { isRead: true }
  );

  res.json({ success: true, messages });
});

export const getConversations = asyncHandler(async (req, res) => {
  const messages = await Message.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }],
  }).sort({ createdAt: -1 });

  const partnerIds = new Set();
  messages.forEach((m) => {
    partnerIds.add(String(m.sender) === String(req.user._id) ? String(m.receiver) : String(m.sender));
  });

  const users = await User.find({ _id: { $in: [...partnerIds] } }).select('name email role profileImage');
  res.json({ success: true, conversations: users });
});
