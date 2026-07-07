import React, { useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

function Verify() {
  const { username } = useParams();
  const location = useLocation();
  const devOtp = location.state?.devOtp;
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { verifyOtp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp.trim()) return;
    setLoading(true);
    setError('');
    try {
      await verifyOtp(username, otp.trim());
      navigate('/login');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-ig-card border border-ig-border rounded-2xl p-8 text-center">
        <h2 className="text-xl font-semibold mb-2">Verify your account</h2>
        <p className="text-ig-secondary text-sm mb-6">
          Enter the code we sent for <span className="text-white">{username}</span>
        </p>

        {devOtp && (
          <p className="text-xs text-ig-secondary mb-4 bg-ig-elevated border border-ig-border rounded-lg py-2 px-3">
            No email service is configured yet — your code is{' '}
            <span className="font-semibold text-white">{devOtp}</span>
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="bg-ig-elevated border border-ig-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-ig-blue text-center tracking-widest"
          />

          {error && <p className="text-ig-danger text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-ig-blue hover:bg-ig-bluehover rounded-lg py-2.5 font-semibold text-sm mt-2 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Verifying...' : 'Verify'}
          </button>
        </form>

        <p className="text-sm text-ig-secondary mt-6">
          <Link to="/login" className="text-ig-blue font-semibold">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Verify;
