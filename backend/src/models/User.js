import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ['investor', 'entrepreneur'], required: true },
    bio: { type: String, default: '' },
    profileImage: { type: String, default: '' },
    startupHistory: [{ type: String }],
    investmentHistory: [{ type: String }],
    interests: [{ type: String }],
    company: { type: String, default: '' },
    title: { type: String, default: '' },
    fundingStage: { type: String, default: '' },
    fundingNeed: { type: String, default: '' },
    investmentRange: { type: String, default: '' },
    refreshToken: { type: String, select: false },
    otpCode: { type: String, select: false },
    otpExpiresAt: { type: Date, select: false },
    twoFactorEnabled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  return next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

export default mongoose.model('User', userSchema);
