import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="glass-card p-8 text-center max-w-sm">
          <p className="text-4xl mb-4">🔒</p>
          <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
            Access Denied
          </h3>
          <p className="text-sm text-surface-500 dark:text-surface-400">
            You need {requiredRole} privileges to access this page.
          </p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
