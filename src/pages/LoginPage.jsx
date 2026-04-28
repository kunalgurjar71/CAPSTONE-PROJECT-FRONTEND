import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '../features/auth/authSlice';
import { Navigate } from 'react-router-dom';
import { HiEye, HiEyeSlash } from 'react-icons/hi2';

const LoginPage = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(username, password));
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center shadow-xl shadow-primary-500/25 mb-4">
            <span className="text-white font-bold text-2xl">M</span>
          </div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Welcome to MandiLens</h1>
          <p className="text-sm text-surface-400 mt-2">Sign in to access market intelligence</p>
        </div>

        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-sm text-red-600 dark:text-red-400 animate-fade-in">
                {error}
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">Username</label>
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={(e) => { setUsername(e.target.value); dispatch(clearError()); }}
                placeholder="Enter username"
                className="input-field"
                required
                autoFocus
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">Password</label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); dispatch(clearError()); }}
                  placeholder="Enter password"
                  className="input-field pr-10"
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400">
                  {showPass ? <HiEyeSlash className="w-4 h-4" /> : <HiEye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-surface-200 dark:border-surface-700">
            <p className="text-xs text-surface-400 text-center mb-3">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => { setUsername('farmer'); setPassword('farmer123'); }}
                className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-center hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors"
              >
                <span className="text-xl">👨‍🌾</span>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-1">Farmer</p>
                <p className="text-[10px] text-surface-400">farmer / farmer123</p>
              </button>
              <button
                onClick={() => { setUsername('admin'); setPassword('admin123'); }}
                className="p-3 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-center hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
              >
                <span className="text-xl">👩‍💼</span>
                <p className="text-xs font-semibold text-primary-700 dark:text-primary-400 mt-1">Admin</p>
                <p className="text-[10px] text-surface-400">admin / admin123</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
