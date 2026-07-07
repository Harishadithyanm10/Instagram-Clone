import api from './api';

// POST /follow/{user_id}
// response: { message: "Followed" } or { message: "Unfollowed" }
export const toggleFollow = (userId) => api.post(`/follow/${userId}`);
