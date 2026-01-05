import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import logo from '../assets/logo.png';
import headerLogo from '../assets/digital_flake.png';

// Profile Icon
const ProfileIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="4" stroke="white" strokeWidth="2"/>
    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Warning Icon
const WarningIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Logout Modal Component
const LogoutModal: React.FC<{ open: boolean; onClose: () => void; onConfirm: () => void }> = ({ open, onClose, onConfirm }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-sm w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="text-red-500">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 9v4m0 4h.01" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <div className="text-xl font-bold text-gray-800 mb-2">Log Out</div>
        <div className="text-gray-500 mb-6">Are you sure you want to log out?</div>
        <div className="flex justify-center gap-4">
          <button 
            className="px-8 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors font-medium"
            onClick={onClose}
          >
            Cancel
          </button>
          <button 
            className="px-8 py-2 rounded-full bg-purple-700 text-white hover:bg-purple-800 transition-colors font-medium"
            onClick={onConfirm}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const [showLogout, setShowLogout] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-purple-800 h-16 flex items-center justify-between px-6 shadow-md">
        <div className="flex items-center">
          <img src={headerLogo} alt="Digitalflake" className="h-10" />
        </div>
        <button 
          onClick={() => setShowLogout(true)}
          className="text-white hover:bg-purple-700 p-2 rounded-full transition-colors"
        >
          <ProfileIcon />
        </button>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center bg-gray-100 p-6">
          <div className="bg-white rounded-xl shadow-md w-full h-full flex flex-col items-center justify-center">
            <img src={logo} alt="Digitalflake Logo" className="w-48 h-auto mb-6" />
            <div className="text-gray-500 text-lg">Welcome to Digitalflake admin</div>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      <LogoutModal 
        open={showLogout} 
        onClose={() => setShowLogout(false)} 
        onConfirm={handleLogout}
      />
    </div>
  );
};

export default Dashboard;
