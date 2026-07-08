import axiosInstance from './axios';

export const api = {
  get: (url, config) => axiosInstance.get(url, config).then(r => r.data),
  post: (url, data, config) => axiosInstance.post(url, data, config).then(r => r.data),
  put: (url, data, config) => axiosInstance.put(url, data, config).then(r => r.data),
  patch: (url, data, config) => axiosInstance.patch(url, data, config).then(r => r.data),
  delete: (url, config) => axiosInstance.delete(url, config).then(r => r.data),
};

export default api;
