import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validate password length
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#E8DEF3' }}>
      {/* Login Form */}
      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex flex-col items-center mb-8">
          <img src={logo} alt="Digitalflake Logo" className="w-48 h-auto mb-4" />
          <div className="text-gray-500">Welcome to Digitalflake admin</div>
        </div>
        
        {/* Email Input */}
        <div className="relative mb-4">
          <input
            type="email"
            id="email"
            placeholder=" "
            className="w-full p-3 pt-5 border border-gray-300 rounded focus:outline-none focus:border-purple-500 peer"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <label 
            htmlFor="email"
            className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs"
          >
            Email-id
          </label>
        </div>
        
        {/* Password Input */}
        <div className="relative mb-2">
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            placeholder=" "
            className="w-full p-3 pt-5 border border-gray-300 rounded focus:outline-none focus:border-purple-500 peer pr-10"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={6}
          />
          <label 
            htmlFor="password"
            className="absolute left-3 top-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs"
          >
            Password
          </label>
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            )}
          </button>
        </div>
        
        <div className="flex justify-end mb-6">
          <button type="button" className="text-purple-700 text-sm hover:underline" onClick={() => navigate('/forgot-password')}>
            Forgot Password?
          </button>
        </div>
        
        {error && <div className="text-red-500 mb-4 text-center text-sm">{error}</div>}
        
        <button type="submit" className="w-full bg-purple-800 text-white py-3 rounded-lg hover:bg-purple-900 font-medium transition-colors">
          Log In
        </button>
      </form>
    </div>
  );
};

export default Login;
