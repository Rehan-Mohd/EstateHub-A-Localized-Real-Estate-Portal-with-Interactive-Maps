import api from './api';

const APPOINTMENTS_BASE = '/appointments';

export const appointmentsService = {
  list: () => api.get(APPOINTMENTS_BASE),
  create: (payload) => api.post(APPOINTMENTS_BASE, payload),
  update: (id, payload) => api.patch(`${APPOINTMENTS_BASE}/${id}`, payload),
  remove: (id) => api.delete(`${APPOINTMENTS_BASE}/${id}`),
};

export default appointmentsService;
