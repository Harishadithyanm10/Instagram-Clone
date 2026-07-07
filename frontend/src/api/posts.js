import api from './api';

// POST /posts/  (multipart/form-data: caption, image)
export const createPost = (formData) => api.post('/posts/', formData);

// GET /posts/feed
export const getFeed = () => api.get('/posts/feed');

// GET /posts/user/{user_id}
export const getUserPosts = (userId) => api.get(`/posts/user/${userId}`);
