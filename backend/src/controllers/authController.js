import crypto from 'crypto';
import User from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.js';
import { sendOtpEmail } from '../services/emailService.js';
import { env } from '../config/env.js';

const buildTokens = (user) => {
  const payload = { id: user._id, role: user.role };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
};

const sanitizeUser = (user) => ({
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
  twoFactorEnabled: user.twoFactorEnabled,
  createdAt: user.createdAt,
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, bio, interests } = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    throw new AppError('Email already registered', 409);
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
    bio,
    interests: interests || [],
  });

  const tokens = buildTokens(user);
  user.refreshToken = tokens.refreshToken;
  await user.save();

  res.status(201).json({
    success: true,
    user: sanitizeUser(user),
    ...tokens,
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password, otp } = req.body;

  const user = await User.findOne({ email }).select('+password +otpCode +otpExpiresAt');
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  if (user.twoFactorEnabled) {
    if (!otp) {
      const code = crypto.randomInt(100000, 999999).toString();
      user.otpCode = code;
      user.otpExpiresAt = new Date(Date.now() + env.otpExpiryMinutes * 60 * 1000);
      await user.save();
      await sendOtpEmail(user.email, code);
      return res.status(200).json({ success: true, requiresOtp: true, message: 'OTP sent to email' });
    }

    if (user.otpCode !== otp || user.otpExpiresAt < new Date()) {
      throw new AppError('Invalid or expired OTP', 401);
    }

    user.otpCode = undefined;
    user.otpExpiresAt = undefined;
  }

  const tokens = buildTokens(user);
  user.refreshToken = tokens.refreshToken;
  await user.save();

  res.json({
    success: true,
    user: sanitizeUser(user),
    ...tokens,
  });
});

export const logout = asyncHandler(async (req, res) => {
  req.user.refreshToken = undefined;
  await req.user.save();
  res.json({ success: true, message: 'Logged out successfully' });
});

export const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    throw new AppError('Refresh token required', 400);
  }

  const decoded = verifyRefreshToken(refreshToken);
  const user = await User.findById(decoded.id).select('+refreshToken');
  if (!user || user.refreshToken !== refreshToken) {
    throw new AppError('Invalid refresh token', 401);
  }

  const tokens = buildTokens(user);
  user.refreshToken = tokens.refreshToken;
  await user.save();

  res.json({ success: true, ...tokens });
});

export const enable2FA = asyncHandler(async (req, res) => {
  req.user.twoFactorEnabled = true;
  await req.user.save();
  res.json({ success: true, message: 'Two-factor authentication enabled' });
});
