import { HTTP_STATUS } from '../constants/index.js';
import { ApiError } from '../utils/ApiError.js';

export const allowRoles = (...roles) => {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ApiError(HTTP_STATUS.FORBIDDEN, 'You do not have permission to access this resource.'));
    }

    return next();
  };
};
