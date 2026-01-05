import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

// Icons as components
const HomeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M469.33 197.12L282.24 36.693c-14.72-12.8-37.76-12.8-52.48 0L42.67 197.12c-9.387 8.107-14.72 20.053-14.72 32.427v229.12c0 23.467 19.2 42.667 42.667 42.667h128V352h106.667v149.333h128c23.467 0 42.667-19.2 42.667-42.667V229.547c0-12.373-5.333-24.32-14.72-32.427z" stroke="currentColor" strokeWidth="40" fill="none"/>
  </svg>
);

const CategoryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
    <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
    <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
    <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

const SubcategoryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="5" cy="5" r="2.5" stroke="currentColor" strokeWidth="2"/>
    <rect x="10" y="3" width="10" height="4" rx="2" stroke="currentColor" strokeWidth="2"/>
    <circle cx="5" cy="12" r="2.5" stroke="currentColor" strokeWidth="2"/>
    <rect x="10" y="10" width="10" height="4" rx="2" stroke="currentColor" strokeWidth="2"/>
    <circle cx="5" cy="19" r="2.5" stroke="currentColor" strokeWidth="2"/>
    <rect x="10" y="17" width="10" height="4" rx="2" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

const ProductsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 1.875L28 8.375V24.625L15 31.1094L2 24.625V8.375L15 1.875ZM24.7656 9L15 4.125L11.2344 6L20.9375 10.9062L24.7656 9ZM15 13.875L18.7188 12.0312L9 7.125L5.23438 9L15 13.875ZM4 10.625V23.375L14 28.375V15.625L4 10.625ZM16 28.375L26 23.375V10.625L16 15.625V28.375Z" fill="currentColor"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.00002 3.00009L5.00002 21.0001C5.00059 21.1823 5.05085 21.361 5.1454 21.5168C5.23994 21.6726 5.37518 21.7996 5.53657 21.8843C5.69796 21.9689 5.87938 22.008 6.0613 21.9972C6.24322 21.9864 6.41876 21.9262 6.56902 21.8231L19.569 12.8231C20.108 12.4501 20.108 11.5521 19.569 11.1781L6.56902 2.17809C6.41908 2.07391 6.24345 2.01282 6.06122 2.00145C5.879 1.99008 5.69714 2.02887 5.53541 2.1136C5.37368 2.19833 5.23826 2.32576 5.14387 2.48205C5.04948 2.63834 4.99973 2.81751 5.00002 3.00009Z" fill="currentColor"/>
  </svg>
);

const navItems = [
  { path: '/dashboard', label: 'Home', icon: HomeIcon },
  { path: '/category', label: 'Category', icon: CategoryIcon },
  { path: '/subcategory', label: 'Subcategory', icon: SubcategoryIcon },
  { path: '/product', label: 'Products', icon: ProductsIcon },
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <div className="bg-white w-64 min-h-screen flex flex-col border-r border-gray-200">
      <nav className="flex-1 py-6 px-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path === '/dashboard' && location.pathname === '/dashboard') ||
            (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-5 py-4 mb-2 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-yellow-100 text-gray-800' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center gap-4">
                <item.icon />
                <span className="font-medium text-base">{item.label}</span>
              </div>
              <ArrowIcon />
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
