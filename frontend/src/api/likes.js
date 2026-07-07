import api from './api';

// POST /likes/{post_id}
// response: { message: "Liked" } or { message: "Unliked" }
export const toggleLike = (postId) => api.post(`/likes/${postId}`);
