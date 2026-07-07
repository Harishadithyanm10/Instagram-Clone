import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useContext,
} from 'react';
import { loginUser, registerUser, verifyOtp as verifyOtpApi } from '../api/auth';
import { getCurrentUser as fetchCurrentUser } from '../api/users';
import { onUnauthorized } from '../api/api';
import { connectSocket, disconnectSocket } from '../utils/socket';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState('');

  // Load /users/me using whatever token is currently stored.
  const loadCurrentUser = useCallback(async () => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      setUser(null);
      setAuthenticated(false);
      setLoading(false);
      return null;
    }
    try {
      const res = await fetchCurrentUser();
      setUser(res.data);
      setAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(res.data));
      if (res.data?.id) connectSocket(res.data.id);
      return res.data;
    } catch (err) {
      setUser(null);
      setAuthenticated(false);
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCurrentUser();
    // Any 401 anywhere in the app should log the user out immediately.
    const unsubscribe = onUnauthorized(() => {
      setUser(null);
      setAuthenticated(false);
      disconnectSocket();
    });
    return () => {
      unsubscribe();
      disconnectSocket();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(async (user_name, password) => {
    setError('');
    const res = await loginUser({ user_name, password });
    const { access_token } = res.data;
    localStorage.setItem('access_token', access_token);
    const me = await loadCurrentUser();
    return me;
  }, [loadCurrentUser]);

  const register = useCallback(async (payload) => {
    setError('');
    const res = await registerUser(payload);
    return res.data;
  }, []);

  const verifyOtp = useCallback(async (user_name, otp) => {
    setError('');
    const res = await verifyOtpApi({ user_name, otp });
    return res.data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    disconnectSocket();
    setUser(null);
    setAuthenticated(false);
  }, []);

  const checkToken = useCallback(() => {
    return !!localStorage.getItem('access_token');
  }, []);

  const value = {
    user,
    setUser,
    loading,
    authenticated,
    error,
    login,
    logout,
    register,
    verifyOtp,
    checkToken,
    refreshUser: loadCurrentUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuthContext = () => useContext(AuthContext);

export default AuthContext;
