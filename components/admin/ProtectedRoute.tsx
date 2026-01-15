
import React from 'react';
import { Navigate } from 'react-router-dom';
import { AdminBackend } from '../../services/adminBackend';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  if (!AdminBackend.isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
};
