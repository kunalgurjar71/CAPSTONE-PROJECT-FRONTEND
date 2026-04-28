import React from 'react';
import { HiExclamationTriangle, HiArrowPath } from 'react-icons/hi2';

// Error Boundary Class Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          error={this.state.error}
          resetError={this.handleReset}
        />
      );
    }
    return this.props.children;
  }
}

// Functional Error Fallback Component
export const ErrorFallback = ({ error, resetError, message }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] p-8">
      <div className="glass-card p-8 max-w-md w-full text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
          <HiExclamationTriangle className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
          Something went wrong
        </h3>
        <p className="text-sm text-surface-500 dark:text-surface-400">
          {message || error?.message || 'An unexpected error occurred. Please try again.'}
        </p>
        {resetError && (
          <button onClick={resetError} className="btn-primary mx-auto">
            <HiArrowPath className="w-4 h-4" />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorBoundary;
