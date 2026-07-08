import api from './api';

const AUTH_BASE = '/auth';

export const authService = {
  register: (payload) => api.post(`${AUTH_BASE}/register`, payload),
  login: (payload) => api.post(`${AUTH_BASE}/login`, payload),
  logout: () => api.post(`${AUTH_BASE}/logout`),
  refresh: () => api.post(`${AUTH_BASE}/refresh`),
  me: () => api.get(`${AUTH_BASE}/me`),
  forgotPassword: (payload) => api.post(`${AUTH_BASE}/forgot-password`, payload),
  resetPassword: (payload) => api.post(`${AUTH_BASE}/reset-password`, payload),
  sendVerification: () => api.post(`${AUTH_BASE}/send-verification`),
  verifyEmail: (token) => api.get(`${AUTH_BASE}/verify-email?token=${encodeURIComponent(token)}`),
};

export default authService;
