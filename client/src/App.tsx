import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import CategoryPage from './pages/Category';
import AddEditCategory from './pages/AddEditCategory';
import EditCategory from './pages/EditCategory';
import SubcategoryPage from './pages/Subcategory';
import AddSubcategory from './pages/AddSubcategory';
import EditSubcategory from './pages/EditSubcategory';
import ProductPage from './pages/Product';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/category" element={<CategoryPage />} />
        <Route path="/category/add" element={<AddEditCategory />} />
        <Route path="/category/edit/:id" element={<EditCategory />} />
        <Route path="/subcategory" element={<SubcategoryPage />} />
        <Route path="/subcategory/add" element={<AddSubcategory />} />
        <Route path="/subcategory/edit/:id" element={<EditSubcategory />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/product/add" element={<AddProduct />} />
        <Route path="/product/edit/:id" element={<EditProduct />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
