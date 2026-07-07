import api from './api';

// GET /users/me
export const getCurrentUser = () => api.get('/users/me');

// PATCH /users/me  (multipart: full_name?, image?)
export const updateProfile = (formData) =>
  api.patch('/users/me', formData);

// GET /users/search?query=har
export const searchUsers = (query) =>
  api.get('/users/search', { params: { query } });

// GET /users/profile/{user_id}
export const getUserProfile = (userId) => api.get(`/users/profile/${userId}`);
