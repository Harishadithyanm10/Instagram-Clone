import api from './api';

// GET /search/?q=  -> { users: [...], posts: [...] }
export const searchAll = (q) => api.get('/search/', { params: { q } });
