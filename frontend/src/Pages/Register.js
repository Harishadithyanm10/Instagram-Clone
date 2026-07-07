import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

function Register() {
  const [form, setForm] = useState({ email: '', full_name: '', user_name: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.full_name || !form.user_name || !form.password) return;
    setLoading(true);
    setError('');
    try {
      const data = await register(form);
      navigate(`/verify/${form.user_name}`, { state: { devOtp: data?.otp } });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm bg-ig-card border border-ig-border rounded-2xl p-8">
        <h1 className="text-4xl italic font-bold text-center mb-2 bg-ig-gradient bg-clip-text text-transparent">
          Instagram
        </h1>
        <p className="text-center text-ig-secondary text-sm mb-6">
          Sign up to see photos and videos from your friends.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={update('email')}
            className="bg-ig-elevated border border-ig-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-ig-blue"
          />
          <input
            type="text"
            placeholder="Full Name"
            value={form.full_name}
            onChange={update('full_name')}
            className="bg-ig-elevated border border-ig-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-ig-blue"
          />
          <input
            type="text"
            placeholder="Username"
            value={form.user_name}
            onChange={update('user_name')}
            className="bg-ig-elevated border border-ig-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-ig-blue"
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={update('password')}
            className="bg-ig-elevated border border-ig-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-ig-blue"
          />

          {error && <p className="text-ig-danger text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-ig-blue hover:bg-ig-bluehover rounded-lg py-2.5 font-semibold text-sm mt-2 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Signing up...' : 'Sign up'}
          </button>
        </form>

        <p className="text-center text-sm text-ig-secondary mt-6">
          Have an account?{' '}
          <Link to="/login" className="text-ig-blue font-semibold">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
