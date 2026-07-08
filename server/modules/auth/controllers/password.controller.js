import { authService } from '../services/auth.service.js';
import { ApiResponse } from '../../../shared/utils/ApiResponse.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const token = await authService.forgotPassword(email);

    // For now, log reset URL to console. In production, send email.
    const resetUrl = `${req.protocol}://${req.get('host')}${req.baseUrl.replace(/\/$/, '')}/reset-password?token=${token}`;
    console.info('Password reset URL:', resetUrl);

    const response = new ApiResponse(HTTP_STATUS.OK, 'Password reset email sent (check server logs).');
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    await authService.resetPassword(token, password);
    const response = new ApiResponse(HTTP_STATUS.OK, 'Password has been reset.');
    return res.status(response.statusCode).json(response);
  } catch (err) {
    return next(err);
  }
};
