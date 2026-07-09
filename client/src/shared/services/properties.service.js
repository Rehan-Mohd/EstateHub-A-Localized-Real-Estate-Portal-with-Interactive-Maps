import api from './api';

const PROPERTIES_BASE = '/properties';

export const propertiesService = {
  list: () => api.get(PROPERTIES_BASE),
  getById: (id) => api.get(`${PROPERTIES_BASE}/${id}`),
  create: (payload, isFormData = false) => api.post(PROPERTIES_BASE, payload, isFormData ? { headers: { 'Content-Type': 'multipart/form-data' } } : undefined),
  update: (id, payload) => api.patch(`${PROPERTIES_BASE}/${id}`, payload),
  delete: (id) => api.delete(`${PROPERTIES_BASE}/${id}`),
};

export default propertiesService;
