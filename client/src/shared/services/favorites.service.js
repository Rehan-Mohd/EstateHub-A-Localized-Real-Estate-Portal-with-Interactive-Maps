import api from './api';

const FAVORITES_BASE = '/favorites';

export const favoritesService = {
  list: () => api.get(FAVORITES_BASE),
  toggle: (propertyId) => api.post(`${FAVORITES_BASE}/${propertyId}/toggle`),
};

export default favoritesService;
