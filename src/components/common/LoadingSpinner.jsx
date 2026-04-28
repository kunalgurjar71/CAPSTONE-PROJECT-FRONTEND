import React from 'react';

const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className="relative">
        <div
          className={`${sizeClasses[size]} rounded-full border-2 border-surface-200 dark:border-surface-700`}
        />
        <div
          className={`${sizeClasses[size]} rounded-full border-2 border-transparent border-t-primary-500 animate-spin absolute inset-0`}
        />
      </div>
      {text && (
        <p className="text-sm text-surface-500 dark:text-surface-400 animate-pulse">{text}</p>
      )}
    </div>
  );
};

export const ShimmerCard = () => (
  <div className="glass-card p-5 space-y-3">
    <div className="shimmer-loading h-4 w-3/4 rounded" />
    <div className="shimmer-loading h-3 w-1/2 rounded" />
    <div className="shimmer-loading h-8 w-full rounded mt-2" />
    <div className="flex gap-2">
      <div className="shimmer-loading h-3 w-1/4 rounded" />
      <div className="shimmer-loading h-3 w-1/4 rounded" />
    </div>
  </div>
);

export const ShimmerTable = ({ rows = 5 }) => (
  <div className="glass-card overflow-hidden">
    <div className="shimmer-loading h-12 w-full" />
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex gap-4 p-4 border-t border-surface-100 dark:border-surface-800">
        <div className="shimmer-loading h-4 w-1/5 rounded" />
        <div className="shimmer-loading h-4 w-1/5 rounded" />
        <div className="shimmer-loading h-4 w-1/5 rounded" />
        <div className="shimmer-loading h-4 w-1/5 rounded" />
        <div className="shimmer-loading h-4 w-1/5 rounded" />
      </div>
    ))}
  </div>
);

export default LoadingSpinner;
