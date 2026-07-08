import jwt from 'jsonwebtoken';
import User from '../../users/models/user.model.js';
import RefreshToken from '../models/refreshToken.model.js';
import { env } from '../../../config/env.js';
import { ApiError } from '../../../shared/utils/ApiError.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';
import crypto from 'crypto';

const signToken = (payload, secret, expiresIn) => jwt.sign(payload, secret, { expiresIn });

const parseExpiryMs = (str) => {
  // supports formats like '7d', '15m', '1h', '30s'
  if (!str) return 0;
  const match = String(str).trim().match(/^(\d+)([smhd])$/i);
  if (!match) return 0;
  const value = Number(match[1]);
  const unit = match[2].toLowerCase();
  switch (unit) {
    case 's':
      return value * 1000;
    case 'm':
      return value * 60 * 1000;
    case 'h':
      return value * 60 * 60 * 1000;
    case 'd':
      return value * 24 * 60 * 60 * 1000;
    default:
      return 0;
  }
};

export const authService = {
  async register(data) {
    const exists = await User.findOne({ email: data.email });
    if (exists) {
      throw new ApiError(HTTP_STATUS.CONFLICT, 'Email already exists.');
    }

    const user = await User.create(data);
    return user;
  },

  async login(email, password) {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid credentials.');
    }

    const valid = await user.comparePassword(password);
    if (!valid) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid credentials.');
    }

    const accessToken = signToken({ id: user._id, role: user.role }, env.jwt.accessSecret, env.jwt.accessExpiresIn);
    const refreshToken = signToken({ id: user._id }, env.jwt.refreshSecret, env.jwt.refreshExpiresIn);

    // persist refresh token
    const expiresMs = parseExpiryMs(env.jwt.refreshExpiresIn) || 7 * 24 * 60 * 60 * 1000;
    const expiresAt = new Date(Date.now() + expiresMs);
    await RefreshToken.create({ token: refreshToken, user: user._id, expiresAt });

    return { user, accessToken, refreshToken };
  },

  async me(userId) {
    const user = await User.findById(userId).lean();
    return user;
  },
  async refresh(token) {
    try {
      const payload = jwt.verify(token, env.jwt.refreshSecret);
      const stored = await RefreshToken.findOne({ token, revoked: false });
      if (!stored) throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid refresh token.');
      if (stored.expiresAt < new Date()) {
        stored.revoked = true;
        await stored.save();
        throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Refresh token expired.');
      }

      const user = await User.findById(payload.id);
      if (!user) throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid refresh token.');

      // revoke old token
      stored.revoked = true;
      await stored.save();

      // issue rotated refresh token
      const newRefreshToken = signToken({ id: user._id }, env.jwt.refreshSecret, env.jwt.refreshExpiresIn);
      const expiresMs = parseExpiryMs(env.jwt.refreshExpiresIn) || 7 * 24 * 60 * 60 * 1000;
      const expiresAt = new Date(Date.now() + expiresMs);
      await RefreshToken.create({ token: newRefreshToken, user: user._id, expiresAt });

      const accessToken = signToken({ id: user._id, role: user.role }, env.jwt.accessSecret, env.jwt.accessExpiresIn);

      return { accessToken, refreshToken: newRefreshToken };
    } catch (err) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid refresh token.');
    }
  },
  async revokeRefresh(token) {
    const stored = await RefreshToken.findOne({ token });
    if (!stored) return false;
    stored.revoked = true;
    await stored.save();
    return true;
  },
  async changePassword(userId, currentPassword, newPassword) {
    const user = await User.findById(userId).select('+password');
    if (!user) throw new ApiError(HTTP_STATUS.NOT_FOUND, 'User not found.');
    const valid = await user.comparePassword(currentPassword);
    if (!valid) throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Current password is incorrect.');
    user.password = newPassword;
    await user.save();
    return true;
  },
  async updateProfile(userId, updates) {
    // prevent updating protected fields
    const forbidden = ['password', 'role', 'emailVerified', 'isActive', 'lastLogin', 'passwordChangedAt'];
    forbidden.forEach((f) => delete updates[f]);
    const updated = await User.findByIdAndUpdate(userId, updates, { new: true }).select('-password');
    return updated;
  },
  async forgotPassword(email) {
    const user = await User.findOne({ email });
    if (!user) throw new ApiError(HTTP_STATUS.NOT_FOUND, 'User not found.');

    const token = crypto.randomBytes(32).toString('hex');
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    user.passwordResetToken = hashed;
    user.passwordResetExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    await user.save();
    return token;
  },

  async resetPassword(token, newPassword) {
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({ passwordResetToken: hashed, passwordResetExpires: { $gt: new Date() } }).select('+password');
    if (!user) throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid or expired reset token.');

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    // revoke all refresh tokens for this user
    await RefreshToken.updateMany({ user: user._id, revoked: false }, { revoked: true });
    return true;
  },

  async sendVerification(userId) {
    const user = await User.findById(userId);
    if (!user) throw new ApiError(HTTP_STATUS.NOT_FOUND, 'User not found.');

    const token = crypto.randomBytes(32).toString('hex');
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    user.emailVerificationToken = hashed;
    user.emailVerificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    await user.save();
    return token;
  },

  async verifyEmail(token) {
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({ emailVerificationToken: hashed, emailVerificationExpires: { $gt: new Date() } });
    if (!user) throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid or expired verification token.');

    user.emailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();
    return true;
  },
};
 
