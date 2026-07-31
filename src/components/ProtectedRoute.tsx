import { Navigate } from 'react-router-dom';
import { auth } from '../services/auth';
import type { ReactNode } from 'react';

export const ProtectedRoute = ({
  children,
  requiredRole,
}: {
  children: ReactNode;
  requiredRole?: 'admin' | 'student';
}) => {
  const user = auth.getUser();
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};
