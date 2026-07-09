import Favorite from '../models/favorite.model.js';
import Property from '../../properties/models/property.model.js';
import { ApiError } from '../../../shared/utils/ApiError.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const favoritesService = {
  async list(userId) {
    const favorites = await Favorite.find({ user: userId }).populate('property').lean();
    return favorites;
  },

  async toggle(propertyId, userId) {
    const property = await Property.findById(propertyId);
    if (!property) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Property not found.');
    }

    const existing = await Favorite.findOne({ user: userId, property: propertyId });
    if (existing) {
      await existing.deleteOne();
      return { removed: true, propertyId };
    }

    const favorite = await Favorite.create({ user: userId, property: propertyId });
    return { removed: false, favorite };
  },
};
