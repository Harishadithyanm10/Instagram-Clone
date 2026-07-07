import api from './api';

// POST /reels/  (multipart/form-data: caption, video)
export const uploadReel = (formData) => api.post('/reels/', formData);

// GET /reels/?skip=&limit=
export const getReels = (skip = 0, limit = 20) =>
  api.get('/reels/', { params: { skip, limit } });
