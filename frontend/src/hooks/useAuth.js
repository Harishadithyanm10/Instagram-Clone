import { useAuthContext } from '../context/AuthContext';

// Thin convenience wrapper so pages can do:
//   const { user, login, logout } = useAuth();
export default function useAuth() {
  const ctx = useAuthContext();
  if (!ctx) {
    throw new Error('useAuth must be used within an <AuthProvider>');
  }
  return ctx;
}
