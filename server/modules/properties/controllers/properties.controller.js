import { propertiesService } from '../services/properties.service.js';
import { ApiResponse } from '../../../shared/utils/ApiResponse.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const propertiesController = {
  async list(req, res, next) {
    try {
      const properties = await propertiesService.list(req.query);
      const response = new ApiResponse(HTTP_STATUS.OK, 'Properties retrieved.', properties);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },

  async create(req, res, next) {
    try {
      const propertyData = {
        ...req.body,
        images: req.files || [],
      };
      const property = await propertiesService.create(propertyData, req.user?.id);
      const response = new ApiResponse(HTTP_STATUS.CREATED, 'Property created.', property);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const property = await propertiesService.getById(req.params.id);
      const response = new ApiResponse(HTTP_STATUS.OK, 'Property retrieved.', property);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },

  async update(req, res, next) {
    try {
      const propertyData = {
        ...req.body,
        images: req.files || [],
      };
      const property = await propertiesService.update(req.params.id, propertyData);
      const response = new ApiResponse(HTTP_STATUS.OK, 'Property updated.', property);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },

  async remove(req, res, next) {
    try {
      const property = await propertiesService.remove(req.params.id);
      const response = new ApiResponse(HTTP_STATUS.OK, 'Property removed.', property);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },
};

export default propertiesController;
