import Property from '../models/property.model.js';
import { ApiError } from '../../../shared/utils/ApiError.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const propertiesService = {
  async list(filters = {}) {
    const query = { isActive: true, ...filters };
    return Property.find(query).sort({ createdAt: -1 }).lean();
  },

  async create(payload, ownerId) {
    return Property.create({ ...payload, owner: ownerId });
  },

  async getById(id) {
    const property = await Property.findById(id).lean();
    if (!property) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Property not found.');
    }
    return property;
  },

  async update(id, payload) {
    const property = await Property.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
    if (!property) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Property not found.');
    }
    return property;
  },

  async remove(id) {
    const property = await Property.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!property) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Property not found.');
    }
    return property;
  },
};

export default propertiesService;
