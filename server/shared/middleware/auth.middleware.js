import { HTTP_STATUS } from '../constants/index.js';
import { ApiError } from '../utils/ApiError.js';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

export const requireAuth = (req, _res, next) => {
  if (!req.user) {
    return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Authentication required.'));
  }

  return next();
};

export const authenticateAccessToken = (req, _res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
  if (!token) return next();

  try {
    const payload = jwt.verify(token, env.jwt.accessSecret);
    req.user = { id: payload.id, role: payload.role };
  } catch (err) {
    // invalid token -> ignore and let requireAuth handle missing user
  }

  return next();
};
