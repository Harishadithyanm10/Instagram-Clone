import api from './api';

// POST /comments/{post_id}  body: { content }
export const createComment = (postId, content) =>
  api.post(`/comments/${postId}`, { content });

// GET /comments/{post_id}
export const getComments = (postId) => api.get(`/comments/${postId}`);
