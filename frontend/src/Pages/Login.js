import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

function Login() {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userName.trim() || !password) return;
    setLoading(true);
    setError('');
    try {
      await login(userName.trim(), password);
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-ig-card border border-ig-border rounded-2xl p-8">
        <h1 className="text-4xl italic font-bold text-center mb-8 bg-ig-gradient bg-clip-text text-transparent">
          Instagram
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="bg-ig-elevated border border-ig-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-ig-blue"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-ig-elevated border border-ig-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-ig-blue"
          />

          {error && <p className="text-ig-danger text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-ig-blue hover:bg-ig-bluehover rounded-lg py-2.5 font-semibold text-sm mt-2 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <p className="text-center text-sm text-ig-secondary mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-ig-blue font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
