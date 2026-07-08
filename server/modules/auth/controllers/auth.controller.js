import { authService } from '../services/auth.service.js';
import { ApiResponse } from '../../../shared/utils/ApiResponse.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    const safe = user.toObject ? user.toObject() : user;
    delete safe.password;
    const response = new ApiResponse(HTTP_STATUS.CREATED, 'User registered successfully.', { user: safe });
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, accessToken, refreshToken } = await authService.login(email, password);

    // Set httpOnly cookie for refresh token
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    });
    const safe = user.toObject ? user.toObject() : user;
    delete safe.password;

    const response = new ApiResponse(HTTP_STATUS.OK, 'Login successful.', { user: safe, accessToken });
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};

export const me = async (req, res, next) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(HTTP_STATUS.UNAUTHORIZED).json({ success: false, message: 'Unauthorized' });
    const user = await authService.me(userId);
    const safe = user.toObject ? user.toObject() : user;
    delete safe.password;
    const response = new ApiResponse(HTTP_STATUS.OK, 'Current user.', { user: safe });
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const token = req.cookies && req.cookies.refreshToken;
    if (!token) return res.status(HTTP_STATUS.UNAUTHORIZED).json({ success: false, message: 'No refresh token' });

    const { accessToken, refreshToken } = await authService.refresh(token);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    const response = new ApiResponse(HTTP_STATUS.OK, 'Token refreshed.', { accessToken });
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    const token = req.cookies && req.cookies.refreshToken;
    if (token) await authService.revokeRefresh(token);
    res.clearCookie('refreshToken');
    const response = new ApiResponse(HTTP_STATUS.OK, 'Logged out.');
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const userId = req.user && req.user.id;
    const { currentPassword, newPassword } = req.body;
    if (!userId) return res.status(HTTP_STATUS.UNAUTHORIZED).json({ success: false, message: 'Unauthorized' });

    await authService.changePassword(userId, currentPassword, newPassword);
    const response = new ApiResponse(HTTP_STATUS.OK, 'Password changed successfully.');
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(HTTP_STATUS.UNAUTHORIZED).json({ success: false, message: 'Unauthorized' });

    const updated = await authService.updateProfile(userId, req.body);
    const safe = updated.toObject ? updated.toObject() : updated;
    delete safe.password;
    const response = new ApiResponse(HTTP_STATUS.OK, 'Profile updated.', { user: safe });
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};
export const authController = {};
