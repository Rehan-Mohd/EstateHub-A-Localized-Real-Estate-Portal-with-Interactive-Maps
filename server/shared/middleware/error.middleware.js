import { isProduction } from '../../config/env.js';
import { HTTP_STATUS } from '../constants/index.js';
import { ApiError } from '../utils/ApiError.js';
import { logger } from '../utils/logger.js';

export const errorMiddleware = (err, _req, res, _next) => {
  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = err.message || 'Internal Server Error';
  const errors = err.errors || [];

  if (!(err instanceof ApiError)) {
    logger.error(err.stack || message);
  }

  return res.status(statusCode).json({
    success: false,
    message,
    errors,
    ...(isProduction ? {} : { stack: err.stack }),
  });
};
