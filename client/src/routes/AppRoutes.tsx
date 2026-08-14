import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { ProtectedRoute } from './ProtectedRoute';

// Public Pages
import { Home } from '../pages/Home';
import { Packages } from '../pages/Packages';
import { PackageDetail } from '../pages/PackageDetail';
import { Booking } from '../pages/Booking';
import { Blog } from '../pages/Blog';
import { BlogDetail } from '../pages/BlogDetail';
import { About } from '../pages/About';
import { Contact } from '../pages/Contact';
import { NotFound } from '../pages/NotFound';

// Admin Pages
import { AdminLogin } from '../pages/admin/AdminLogin';
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { ManagePackages } from '../pages/admin/ManagePackages';
import { ManageBookings } from '../pages/admin/ManageBookings';
import { ManageBlog } from '../pages/admin/ManageBlog';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes Wrapped in MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:slug" element={<PackageDetail />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin Login Route (Standalone) */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Routes Wrapped in AdminLayout */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="packages" element={<ManagePackages />} />
        <Route path="bookings" element={<ManageBookings />} />
        <Route path="blog" element={<ManageBlog />} />
      </Route>
    </Routes>
  );
};
