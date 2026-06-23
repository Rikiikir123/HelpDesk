import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, role }) {
  const stored = localStorage.getItem('user');
  if (!stored) return <Navigate to="/login" replace />;

  const user = JSON.parse(stored);

  if (role && user.role !== role) {
    if (user.role === 'it_staff') return <Navigate to="/it-dashboard" replace />;
    if (user.role === 'admin') return <Navigate to="/admin-dashboard" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
