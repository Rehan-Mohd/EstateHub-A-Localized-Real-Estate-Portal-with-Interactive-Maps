import Appointment from '../models/appointment.model.js';
import Property from '../../properties/models/property.model.js';
import { ApiError } from '../../../shared/utils/ApiError.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const appointmentsService = {
  async list(userId) {
    return Appointment.find({ buyer: userId }).populate('property').sort({ createdAt: -1 }).lean();
  },

  async create(payload, buyerId) {
    const property = await Property.findById(payload.property);
    if (!property) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Property not found.');
    }

    return Appointment.create({
      buyer: buyerId,
      property: payload.property,
      scheduledAt: payload.scheduledAt,
      message: payload.message || '',
      status: 'PENDING',
    });
  },

  async update(id, updates) {
    const appointment = await Appointment.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!appointment) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Appointment not found.');
    }
    return appointment;
  },

  async remove(id) {
    const appointment = await Appointment.findByIdAndDelete(id);
    if (!appointment) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Appointment not found.');
    }
    return appointment;
  },
};
