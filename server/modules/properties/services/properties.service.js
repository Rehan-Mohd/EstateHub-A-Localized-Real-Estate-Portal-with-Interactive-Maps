import Property from '../models/property.model.js';
import { ApiError } from '../../../shared/utils/ApiError.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';
import { uploadToCloudinary } from './cloudinary.service.js';

export const propertiesService = {
  async list(filters = {}) {
    const query = { isActive: true };

    if (filters.search) {
      query.$or = [
        { title: { $regex: filters.search, $options: 'i' } },
        { location: { $regex: filters.search, $options: 'i' } },
        { description: { $regex: filters.search, $options: 'i' } },
      ];
    }

    if (filters.propertyType) {
      query.propertyType = filters.propertyType;
    }

    if (filters.minPrice) {
      query.price = { ...query.price, $gte: Number(filters.minPrice) };
    }

    if (filters.maxPrice) {
      query.price = { ...query.price, $lte: Number(filters.maxPrice) };
    }

    return Property.find(query).sort({ createdAt: -1 }).lean();
  },

  async create(payload, ownerId) {
    const uploadedImages = [];
    const files = Array.isArray(payload.images) ? payload.images : [];

    for (const file of files) {
      if (file && file.buffer && file.mimetype) {
        const imageUrl = await uploadToCloudinary(file);
        uploadedImages.push(imageUrl);
      }
    }

    const normalizedPayload = { ...payload };
    delete normalizedPayload.images;

    return Property.create({
      ...normalizedPayload,
      images: uploadedImages.length ? uploadedImages : files.filter((file) => typeof file === 'string'),
      owner: ownerId,
    });
  },

  async getById(id) {
    const property = await Property.findById(id).lean();
    if (!property) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Property not found.');
    }
    return property;
  },

  async update(id, payload) {
    const uploadedImages = [];
    const files = Array.isArray(payload.images) ? payload.images : [];

    for (const file of files) {
      if (file && file.buffer && file.mimetype) {
        const imageUrl = await uploadToCloudinary(file);
        uploadedImages.push(imageUrl);
      }
    }

    const normalizedPayload = { ...payload };
    delete normalizedPayload.images;

    const property = await Property.findByIdAndUpdate(
      id,
      {
        ...normalizedPayload,
        images: uploadedImages.length ? uploadedImages : files.filter((file) => typeof file === 'string'),
      },
      { new: true, runValidators: true }
    );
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
