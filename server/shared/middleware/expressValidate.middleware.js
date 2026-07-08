import { validationResult } from 'express-validator';
import { HTTP_STATUS } from '../constants/index.js';
import { ApiError } from '../utils/ApiError.js';

export const expressValidate = (req, _res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const extracted = errors.array().map((err) => ({ field: err.param, message: err.msg }));
  return next(new ApiError(HTTP_STATUS.VALIDATION_ERROR, 'Validation failed.', extracted));
};
