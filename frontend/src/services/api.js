import axios from 'axios';
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('gym_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('gym_token');
      localStorage.removeItem('gym_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
export default API;
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  logout: () => API.post('/auth/logout'),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data) => API.put('/auth/profile', data),
  changePassword: (data) => API.put('/auth/change-password', data),
  forgotPassword: (data) => API.post('/auth/forgot-password', data),
};
export const membersAPI = {
  getAll: (params) => API.get('/members', { params }),
  getOne: (id) => API.get(`/members/${id}`),
  create: (data) => API.post('/members', data),
  update: (id, data) => API.put(`/members/${id}`, data),
  delete: (id) => API.delete(`/members/${id}`),
  export: () => API.get('/members/export', { responseType: 'blob' }),
};
export const trainersAPI = {
  getAll: (params) => API.get('/trainers', { params }),
  getOne: (id) => API.get(`/trainers/${id}`),
  create: (data) => API.post('/trainers', data),
  update: (id, data) => API.put(`/trainers/${id}`, data),
  delete: (id) => API.delete(`/trainers/${id}`),
  export: () => API.get('/trainers/export', { responseType: 'blob' }),
};
export const plansAPI = {
  getAll: (params) => API.get('/plans', { params }),
  getOne: (id) => API.get(`/plans/${id}`),
  create: (data) => API.post('/plans', data),
  update: (id, data) => API.put(`/plans/${id}`, data),
  delete: (id) => API.delete(`/plans/${id}`),
};
export const attendanceAPI = {
  mark: (data) => API.post('/attendance', data),
  getAll: (params) => API.get('/attendance', { params }),
  getStats: (params) => API.get('/attendance/stats', { params }),
  export: () => API.get('/attendance/export', { responseType: 'blob' }),
};
export const paymentsAPI = {
  create: (data) => API.post('/payments', data),
  getAll: (params) => API.get('/payments', { params }),
  getMy: () => API.get('/payments/my'),
  export: () => API.get('/payments/export', { responseType: 'blob' }),
};
export const galleryAPI = {
  getAll: (params) => API.get('/gallery', { params }),
  upload: (formData) => API.post('/gallery', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id) => API.delete(`/gallery/${id}`),
};
export const noticesAPI = {
  getAll: (params) => API.get('/notices', { params }),
  create: (data) => API.post('/notices', data),
  update: (id, data) => API.put(`/notices/${id}`, data),
  delete: (id) => API.delete(`/notices/${id}`),
};
export const workoutsAPI = {
  getAll: (params) => API.get('/workouts', { params }),
  create: (data) => API.post('/workouts', data),
  update: (id, data) => API.put(`/workouts/${id}`, data),
  delete: (id) => API.delete(`/workouts/${id}`),
  getStats: () => API.get('/workouts/stats'),
};
export const progressAPI = {
  getAll: () => API.get('/progress'),
  create: (data) => API.post('/progress', data),
  delete: (id) => API.delete(`/progress/${id}`),
};
export const contactAPI = {
  submit: (data) => API.post('/contact', data),
  getAll: () => API.get('/contact'),
  subscribe: (data) => API.post('/newsletter', data),
};
export const adminAPI = {
  getDashboard: () => API.get('/admin/dashboard'),
};
