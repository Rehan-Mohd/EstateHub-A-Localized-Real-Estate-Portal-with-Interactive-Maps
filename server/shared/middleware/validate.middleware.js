import { HTTP_STATUS } from '../constants/index.js';
import { ApiError } from '../utils/ApiError.js';

export const validate = (schema) => {
  return async (req, _res, next) => {
    try {
      await schema.validateAsync({
        body: req.body,
        params: req.params,
        query: req.query,
      });

      return next();
    } catch (error) {
      return next(
        new ApiError(HTTP_STATUS.VALIDATION_ERROR, 'Validation failed.', [
          error.message,
        ])
      );
    }
  };
};
