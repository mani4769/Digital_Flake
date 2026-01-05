import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
}

// Profile Icon
const ProfileIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="4" stroke="white" strokeWidth="2"/>
    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Product Icon
const ProductIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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

const EditProduct: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [subcategoryId, setSubcategoryId] = useState('');
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Inactive');
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [showLogout, setShowLogout] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [filteredSubcategories, setFilteredSubcategories] = useState<Subcategory[]>([]);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showSubcategoryDropdown, setShowSubcategoryDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const subcategoryDropdownRef = useRef<HTMLDivElement>(null);
  const statusDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch categories
    fetch('http://localhost:5000/api/category')
      .then(res => res.json())
      .then(data => setCategories(data));
    // Fetch subcategories
    fetch('http://localhost:5000/api/subcategory')
      .then(res => res.json())
      .then(data => setSubcategories(data));
    // Fetch product data
    fetch(`http://localhost:5000/api/product/${id}`)
      .then(res => res.json())
      .then(data => {
        setName(data.name);
        setCategoryId(data.category?._id || data.category);
        setSubcategoryId(data.subcategory?._id || data.subcategory);
        setStatus(data.status);
        setPreview(data.image.startsWith('http') ? data.image : `http://localhost:5000/uploads/${data.image}`);
      });
  }, [id]);

  useEffect(() => {
    // Filter subcategories based on selected category
    if (categoryId) {
      const filtered = subcategories.filter(sub => 
        sub.category && (sub.category._id === categoryId || (sub.category as any) === categoryId)
      );
      setFilteredSubcategories(filtered);
    } else {
      setFilteredSubcategories([]);
    }
  }, [categoryId, subcategories]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
        setShowCategoryDropdown(false);
      }
      if (subcategoryDropdownRef.current && !subcategoryDropdownRef.current.contains(event.target as Node)) {
        setShowSubcategoryDropdown(false);
      }
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(event.target as Node)) {
        setShowStatusDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('category', categoryId);
    formData.append('subcategory', subcategoryId);
    formData.append('status', status);
    if (image) formData.append('image', image);
    const res = await fetch(`http://localhost:5000/api/product/${id}`, {
      method: 'PUT',
      body: formData,
    });
    if (res.ok) {
      navigate('/product');
    } else {
      setMessage('Error updating product');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const selectedCategory = categories.find(c => c._id === categoryId);
  const selectedSubcategory = subcategories.find(s => s._id === subcategoryId);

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
        <div className="flex-1 bg-white">
          {/* Page Header */}
          <div className="flex items-center gap-3 p-6 border-b">
            <button onClick={() => navigate('/product')} className="text-gray-600 hover:text-gray-800">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <ProductIcon />
            <span className="text-xl font-bold">Edit Product</span>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6">
            {/* Row 1: Product Name, Subcategory, Category */}
            <div className="flex items-start gap-6 flex-wrap mb-6">
              {/* Product Name Field */}
              <div className="flex-1 min-w-[200px]">
                <fieldset className="border border-gray-300 rounded px-3 pb-3">
                  <legend className="text-sm text-gray-500 px-1">Product Name</legend>
                  <input 
                    type="text" 
                    className="w-full outline-none text-gray-700 pt-1"
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    required 
                  />
                </fieldset>
              </div>

              {/* Subcategory Dropdown */}
              <div className="relative min-w-[200px]" ref={subcategoryDropdownRef}>
                <fieldset className="border border-gray-300 rounded px-3 pb-3">
                  <legend className="text-sm text-gray-500 px-1">Subcategory</legend>
                  <div 
                    className="flex items-center justify-between cursor-pointer pt-1"
                    onClick={() => setShowSubcategoryDropdown(!showSubcategoryDropdown)}
                  >
                    <span className="text-gray-700">{selectedSubcategory?.name || ''}</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 9l6 6 6-6" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </fieldset>

                {showSubcategoryDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 max-h-48 overflow-y-auto">
                    {subcategories.map(sub => (
                      <div 
                        key={sub._id}
                        className={`px-4 py-2 cursor-pointer hover:bg-gray-100 flex items-center justify-between ${subcategoryId === sub._id ? 'bg-gray-50' : ''}`}
                        onClick={() => { 
                          setSubcategoryId(sub._id); 
                          setCategoryId(sub.category?._id || (sub.category as any));
                          setShowSubcategoryDropdown(false); 
                        }}
                      >
                        <span>{sub.name}</span>
                        {subcategoryId === sub._id && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Category Dropdown */}
              <div className="relative min-w-[200px]" ref={categoryDropdownRef}>
                <fieldset className="border border-gray-300 rounded px-3 pb-3">
                  <legend className="text-sm text-gray-500 px-1">Category</legend>
                  <div 
                    className="flex items-center justify-between cursor-pointer pt-1"
                    onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                  >
                    <span className="text-gray-700">{selectedCategory?.name || ''}</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 9l6 6 6-6" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </fieldset>

                {showCategoryDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 max-h-48 overflow-y-auto">
                    {categories.map(cat => (
                      <div 
                        key={cat._id}
                        className={`px-4 py-2 cursor-pointer hover:bg-gray-100 flex items-center justify-between ${categoryId === cat._id ? 'bg-gray-50' : ''}`}
                        onClick={() => { setCategoryId(cat._id); setShowCategoryDropdown(false); }}
                      >
                        <span>{cat.name}</span>
                        {categoryId === cat._id && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Row 2: Status and Upload Image */}
            <div className="flex items-start gap-6 flex-wrap">
              {/* Status Dropdown */}
              <div className="relative min-w-[180px]" ref={statusDropdownRef}>
                <fieldset className="border border-gray-300 rounded px-3 pb-3">
                  <legend className="text-sm text-gray-500 px-1">Status</legend>
                  <div 
                    className="flex items-center justify-between cursor-pointer pt-1"
                    onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                  >
                    <span className="text-gray-700">{status}</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 9l6 6 6-6" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </fieldset>

                {showStatusDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10">
                    <div 
                      className={`px-4 py-2 cursor-pointer hover:bg-gray-100 flex items-center justify-between ${status === 'Active' ? 'bg-gray-50' : ''}`}
                      onClick={() => { setStatus('Active'); setShowStatusDropdown(false); }}
                    >
                      <span>Active</span>
                      {status === 'Active' && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                    <div 
                      className={`px-4 py-2 cursor-pointer hover:bg-gray-100 flex items-center justify-between ${status === 'Inactive' ? 'bg-gray-50' : ''}`}
                      onClick={() => { setStatus('Inactive'); setShowStatusDropdown(false); }}
                    >
                      <span>Inactive</span>
                      {status === 'Inactive' && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Upload Image Section */}
              <div>
                <div className="text-sm text-gray-500 mb-2">Upload Image</div>
                <div className="flex items-center gap-4">
                  {/* Preview Images Box - Separate solid border */}
                  {preview && (
                    <div className="w-32 h-28 border border-gray-300 rounded-lg flex items-center justify-center overflow-hidden">
                      <img src={preview} alt="Preview" className="max-w-full max-h-full object-contain" />
                    </div>
                  )}
                  {/* Upload Box - Separate dashed border */}
                  <label className="w-36 h-28 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50">
                    <svg width="40" height="38" viewBox="0 0 49 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M47.5441 24.7794V13.3971C47.5441 10.0429 46.2117 6.82602 43.8399 4.45424C41.4681 2.08245 38.2513 0.75 34.8971 0.75H13.3971C10.0429 0.75 6.82602 2.08245 4.45424 4.45424C2.08245 6.82602 0.75 10.0429 0.75 13.3971V31.1029C0.75 32.7638 1.07713 34.4084 1.7127 35.9428C2.34827 37.4772 3.27985 38.8714 4.45424 40.0458C6.82602 42.4175 10.0429 43.75 13.3971 43.75H29.2312" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M1.40771 34.8971L8.3383 26.8029C9.24849 25.899 10.4431 25.3372 11.7198 25.2127C12.9966 25.0883 14.2772 25.4088 15.3448 26.12C16.4124 26.8312 17.693 27.1517 18.9697 27.0272C20.2465 26.9028 21.4411 26.341 22.3512 25.4371L28.2448 19.5435C29.9382 17.8444 32.1803 16.8022 34.5709 16.6029C36.9616 16.4037 39.3452 17.0604 41.2965 18.4559L47.5442 23.2871M14.0548 17.6212C14.6062 17.6179 15.1515 17.506 15.6597 17.2919C16.1678 17.0778 16.6288 16.7657 17.0164 16.3735C17.4039 15.9812 17.7104 15.5165 17.9184 15.0058C18.1263 14.4951 18.2316 13.9485 18.2283 13.3971C18.225 12.8457 18.1131 12.3003 17.899 11.7922C17.6849 11.284 17.3729 10.823 16.9806 10.4354C16.5884 10.0479 16.1236 9.7414 15.6129 9.53346C15.1022 9.32552 14.5556 9.2202 14.0042 9.22353C12.8906 9.23023 11.8253 9.67904 11.0426 10.4712C10.2599 11.2634 9.82395 12.334 9.83066 13.4476C9.83736 14.5612 10.2862 15.6266 11.0783 16.4093C11.8705 17.1919 12.9412 17.6279 14.0548 17.6212Z" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M41.1119 29.8383V42.4853" stroke="#333" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round"/>
                      <path d="M46.912 35.1627L41.9366 30.1873C41.8288 30.0781 41.7005 29.9914 41.5589 29.9322C41.4173 29.873 41.2654 29.8426 41.112 29.8426C40.9586 29.8426 40.8067 29.873 40.6651 29.9322C40.5236 29.9914 40.3952 30.0781 40.2874 30.1873L35.3121 35.1627" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-xs text-gray-400 text-center mt-1">Upload Maximum allowed<br/>file size is 10MB</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {message && <div className="mt-4 text-center text-red-600">{message}</div>}

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 mt-auto pt-20">
              <button 
                type="button" 
                className="px-10 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors font-medium"
                onClick={() => navigate('/product')}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-12 py-2 rounded-full bg-purple-700 text-white hover:bg-purple-800 transition-colors font-medium"
              >
                Save
              </button>
            </div>
          </form>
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

export default EditProduct;
