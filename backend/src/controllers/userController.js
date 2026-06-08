import User from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const publicProfile = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  bio: user.bio,
  profileImage: user.profileImage,
  startupHistory: user.startupHistory,
  investmentHistory: user.investmentHistory,
  interests: user.interests,
  company: user.company,
  title: user.title,
  fundingStage: user.fundingStage,
  fundingNeed: user.fundingNeed,
  investmentRange: user.investmentRange,
  createdAt: user.createdAt,
});

export const getProfile = asyncHandler(async (req, res) => {
  res.json({ success: true, user: publicProfile(req.user) });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const allowed = [
    'name', 'bio', 'profileImage', 'startupHistory', 'investmentHistory',
    'interests', 'company', 'title', 'fundingStage', 'fundingNeed', 'investmentRange',
  ];

  allowed.forEach((field) => {
    if (req.body[field] !== undefined) {
      req.user[field] = req.body[field];
    }
  });

  await req.user.save();
  res.json({ success: true, user: publicProfile(req.user) });
});

export const getUsersByRole = asyncHandler(async (req, res) => {
  const { role } = req.params;
  if (!['investor', 'entrepreneur'].includes(role)) {
    throw new AppError('Invalid role', 400);
  }

  const users = await User.find({ role, _id: { $ne: req.user._id } }).select('-password');
  res.json({ success: true, users: users.map(publicProfile) });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new AppError('User not found', 404);
  }
  res.json({ success: true, user: publicProfile(user) });
});

export const changePassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('+password');
  const { currentPassword, newPassword } = req.body;

  if (!(await user.comparePassword(currentPassword))) {
    throw new AppError('Current password is incorrect', 400);
  }

  user.password = newPassword;
  await user.save();
  res.json({ success: true, message: 'Password updated successfully' });
});
