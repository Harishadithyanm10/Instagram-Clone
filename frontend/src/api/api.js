import axios from 'axios';

// Central Axios instance.
// Base URL comes from the environment variable so it can be changed
// per environment (dev / staging / prod) without touching code.
const api = axios.create({
  baseURL: process.env.REACT_APP_API,
});

// Attach the JWT (if we have one) to every outgoing request.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Listeners that want to know about a 401 (token expired / invalid)
// so they can redirect to /login, clear context state, etc.
const unauthorizedListeners = [];
export const onUnauthorized = (cb) => {
  unauthorizedListeners.push(cb);
  return () => {
    const idx = unauthorizedListeners.indexOf(cb);
    if (idx > -1) unauthorizedListeners.splice(idx, 1);
  };
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      unauthorizedListeners.forEach((cb) => {
        try {
          cb();
        } catch (e) {
          // ignore listener errors
        }
      });
    }
    return Promise.reject(error);
  }
);

export default api;
