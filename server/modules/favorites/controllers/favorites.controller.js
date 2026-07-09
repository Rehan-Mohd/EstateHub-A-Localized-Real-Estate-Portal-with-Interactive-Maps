import { favoritesService } from '../services/favorites.service.js';
import { ApiResponse } from '../../../shared/utils/ApiResponse.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const favoritesController = {
  async list(req, res, next) {
    try {
      const favorites = await favoritesService.list(req.user.id);
      const response = new ApiResponse(HTTP_STATUS.OK, 'Favorites retrieved.', favorites);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },

  async toggle(req, res, next) {
    try {
      const favorite = await favoritesService.toggle(req.params.propertyId, req.user.id);
      const response = new ApiResponse(HTTP_STATUS.OK, 'Favorite updated.', favorite);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },
};
