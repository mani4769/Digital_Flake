import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import headerLogo from '../assets/digital_flake.png';

interface Category {
  _id: string;
  name: string;
}

interface Subcategory {
  _id: string;
  name: string;
  category: Category;
  image: string;
  status: 'Active' | 'Inactive';
}

// Profile Icon
const ProfileIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="4" stroke="white" strokeWidth="2"/>
    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Subcategory Icon
const SubcategoryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="5" cy="6" r="2" stroke="currentColor" strokeWidth="2"/>
    <circle cx="5" cy="12" r="2" stroke="currentColor" strokeWidth="2"/>
    <circle cx="5" cy="18" r="2" stroke="currentColor" strokeWidth="2"/>
    <line x1="10" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <line x1="10" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <line x1="10" y1="18" x2="20" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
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

// Delete Modal Component
const DeleteModal: React.FC<{ open: boolean; onClose: () => void; onConfirm: () => void }> = ({ open, onClose, onConfirm }) => {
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
        <div className="text-xl font-bold text-gray-800 mb-2">Delete</div>
        <div className="text-gray-500 mb-6">Are you sure you want to delete?</div>
        <div className="flex justify-center gap-4">
          <button 
            className="px-8 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors font-medium"
            onClick={onClose}
          >
            Delete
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

const SubcategoryPage: React.FC = () => {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLogout, setShowLogout] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const fetchSubcategories = () => {
    fetch('http://localhost:5000/api/subcategory')
      .then(res => res.json())
      .then(data => {
        setSubcategories(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchSubcategories();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const handleDelete = async () => {
    if (deleteId) {
      await fetch(`http://localhost:5000/api/subcategory/${deleteId}`, { method: 'DELETE' });
      setShowDelete(false);
      setDeleteId(null);
      fetchSubcategories();
    }
  };

  const filteredSubcategories = subcategories.filter(sub => 
    sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sub.category?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        <div className="flex-1 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <SubcategoryIcon />
              <span className="text-xl font-bold">Sub Category</span>
              <div className="relative ml-4">
                <span className="absolute left-3 top-1/2 -translate-y-1/2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 21L16.657 16.657M16.657 16.657C17.3998 15.9141 17.9891 15.0322 18.3912 14.0616C18.7932 13.0909 19.0002 12.0506 19.0002 11C19.0002 9.94942 18.7932 8.90911 18.3912 7.93848C17.9891 6.96785 17.3998 6.08591 16.657 5.34302C15.9141 4.60014 15.0321 4.01084 14.0615 3.6088C13.0909 3.20675 12.0506 2.99982 11 2.99982C9.94936 2.99982 8.90905 3.20675 7.93842 3.6088C6.96779 4.01084 6.08585 4.60014 5.34296 5.34302C3.84263 6.84335 2.99976 8.87824 2.99976 11C2.99976 13.1218 3.84263 15.1567 5.34296 16.657C6.84329 18.1574 8.87818 19.0002 11 19.0002C13.1217 19.0002 15.1566 18.1574 16.657 16.657Z" stroke="#9D9D9D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <input 
                  type="text" 
                  placeholder="" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 py-2 w-80 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <button 
              onClick={() => navigate('/subcategory/add')}
              className="bg-purple-700 text-white px-6 py-2 rounded-lg hover:bg-purple-800 transition-colors font-medium"
            >
              Add New
            </button>
          </div>

          <div className="bg-white rounded-lg shadow">
            <table className="w-full">
              <thead className="bg-yellow-100">
                <tr>
                  <th className="p-3 text-left font-medium">Id</th>
                  <th className="p-3 text-left font-medium">Sub Category name</th>
                  <th className="p-3 text-left font-medium">Category name</th>
                  <th className="p-3 text-left font-medium">Image</th>
                  <th className="p-3 text-left font-medium">Status</th>
                  <th className="p-3 text-left font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={6} className="text-center p-4">Loading...</td></tr>
                ) : filteredSubcategories.length === 0 ? (
                  <tr><td colSpan={6} className="text-center p-4">No subcategories found.</td></tr>
                ) : (
                  filteredSubcategories.map((sub, idx) => (
                    <tr key={sub._id} className="border-b hover:bg-gray-50">
                      <td className="p-3">{idx + 1}</td>
                      <td className="p-3">{sub.name}</td>
                      <td className="p-3">{sub.category?.name || 'N/A'}</td>
                      <td className="p-3">
                        <img src={sub.image.startsWith('http') ? sub.image : `http://localhost:5000/uploads/${sub.image}`} alt={sub.name} className="w-12 h-12 object-cover rounded" />
                      </td>
                      <td className="p-3">
                        <span className={sub.status === 'Active' ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>{sub.status}</span>
                      </td>
                      <td className="p-3">
                        <button 
                          className="mr-3 text-gray-600 hover:text-blue-600"
                          onClick={() => navigate(`/subcategory/edit/${sub._id}`)}
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                        <button 
                          className="text-gray-600 hover:text-red-600"
                          onClick={() => { setDeleteId(sub._id); setShowDelete(true); }}
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      <LogoutModal 
        open={showLogout} 
        onClose={() => setShowLogout(false)} 
        onConfirm={handleLogout}
      />

      {/* Delete Modal */}
      <DeleteModal 
        open={showDelete} 
        onClose={() => { setShowDelete(false); setDeleteId(null); }} 
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default SubcategoryPage;
