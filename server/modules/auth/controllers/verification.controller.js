import { authService } from '../services/auth.service.js';
import { ApiResponse } from '../../../shared/utils/ApiResponse.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const sendVerification = async (req, res, next) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(HTTP_STATUS.UNAUTHORIZED).json({ success: false, message: 'Unauthorized' });

    const token = await authService.sendVerification(userId);
    const verifyUrl = `${req.protocol}://${req.get('host')}${req.baseUrl.replace(/\/$/, '')}/verify-email?token=${token}`;
    console.info('Email verification URL:', verifyUrl);

    const response = new ApiResponse(HTTP_STATUS.OK, 'Verification email sent (check server logs).');
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    const token = req.query.token || req.params.token;
    await authService.verifyEmail(token);
    const response = new ApiResponse(HTTP_STATUS.OK, 'Email verified successfully.');
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};
