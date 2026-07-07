import api from './api';

// POST /auth/register
// body: { email, full_name, user_name, password }
// response: { message: "OTP sent" }
export const registerUser = (payload) => api.post('/auth/register', payload);

// POST /auth/verify-otp
// body: { user_name, otp }
// response: { message: "Account verified" }
export const verifyOtp = (payload) => api.post('/auth/verify-otp', payload);

// POST /auth/login
// body: { user_name, password }
// response: { access_token, token_type }
export const loginUser = (payload) => api.post('/auth/login', payload);
