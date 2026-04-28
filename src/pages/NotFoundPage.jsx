import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="min-h-[60vh] flex items-center justify-center px-4">
    <div className="text-center animate-slide-up">
      <p className="text-8xl font-bold gradient-text mb-4">404</p>
      <h2 className="text-xl font-semibold text-surface-800 dark:text-surface-200 mb-2">
        Page Not Found
      </h2>
      <p className="text-sm text-surface-400 mb-6 max-w-sm mx-auto">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn-primary">← Back to Dashboard</Link>
    </div>
  </div>
);

export default NotFoundPage;
