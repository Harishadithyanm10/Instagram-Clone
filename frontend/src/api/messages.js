import api from './api';

// POST /messages/
// NOTE: exact body fields were not specified in the API contract.
// Using { receiver_id, content } as the conventional shape - adjust
// here in one place if your backend expects different field names.
export const sendMessage = (receiverId, content) =>
  api.post('/messages/', { receiver_id: receiverId, content });

// GET /messages/{receiver_id}
export const getMessages = (receiverId) => api.get(`/messages/${receiverId}`);
