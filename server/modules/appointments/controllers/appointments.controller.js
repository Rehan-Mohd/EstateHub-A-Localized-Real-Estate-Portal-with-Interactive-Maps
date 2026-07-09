import { appointmentsService } from '../services/appointments.service.js';
import { ApiResponse } from '../../../shared/utils/ApiResponse.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const appointmentsController = {
  async list(req, res, next) {
    try {
      const appointments = await appointmentsService.list(req.user.id);
      const response = new ApiResponse(HTTP_STATUS.OK, 'Appointments retrieved.', appointments);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },

  async create(req, res, next) {
    try {
      const appointment = await appointmentsService.create(req.body, req.user.id);
      const response = new ApiResponse(HTTP_STATUS.CREATED, 'Appointment created.', appointment);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },

  async update(req, res, next) {
    try {
      const appointment = await appointmentsService.update(req.params.id, req.body);
      const response = new ApiResponse(HTTP_STATUS.OK, 'Appointment updated.', appointment);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },

  async remove(req, res, next) {
    try {
      const appointment = await appointmentsService.remove(req.params.id);
      const response = new ApiResponse(HTTP_STATUS.OK, 'Appointment removed.', appointment);
      return res.status(response.statusCode).json(response);
    } catch (error) {
      return next(error);
    }
  },
};
