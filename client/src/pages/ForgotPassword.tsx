import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [devResetUrl, setDevResetUrl] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setDevResetUrl('');
    setLoading(true);
    
    try {
      const res = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      
      if (!res.ok) {
        if (res.status === 404) {
          setError('Email ID not registered. Please check your email or create a new account.');
        } else {
          setError(data.message || 'Request failed');
        }
        setLoading(false);
        return;
      }
      
      setMessage(data.message);
      // For development - show the reset URL directly
      if (data.devResetUrl) {
        setDevResetUrl(data.devResetUrl);
      }
    } catch (err: any) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <div className="text-2xl font-bold text-purple-800 mb-2 text-center">Did you forget your password?</div>
        <div className="text-gray-500 mb-6 text-center text-sm">
          Enter your email address and we'll send you a link to restore your password
        </div>
        <input
          type="email"
          placeholder="Email Address"
          className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg mb-4 text-center text-sm">
            {error}
          </div>
        )}
        {message && (
          <div className="bg-green-50 border border-green-200 text-green-600 p-3 rounded-lg mb-4 text-center text-sm">
            ✓ {message}
          </div>
        )}
        {devResetUrl && (
          <div className="bg-blue-50 border border-blue-200 text-blue-700 p-3 rounded-lg mb-4 text-sm">
            <div className="font-medium mb-2">🔧 Development Mode - Click to reset:</div>
            <a 
              href={devResetUrl} 
              className="text-purple-600 hover:text-purple-800 underline break-all"
            >
              Reset Password
            </a>
          </div>
        )}
        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-purple-700 text-white py-3 rounded-lg hover:bg-purple-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Sending...' : 'Request Reset Link'}
        </button>
        <div className="text-center mt-4">
          <button 
            type="button" 
            className="text-purple-600 hover:text-purple-800 text-sm font-medium" 
            onClick={() => navigate('/')}
          >
            ← Back to Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
