import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../../features/theme/themeSlice';
import { HiSun, HiMoon } from 'react-icons/hi';

const ThemeToggle = React.memo(() => {
  const dispatch = useDispatch();
  const { mode } = useSelector((state) => state.theme);

  return (
    <button
      id="theme-toggle-btn"
      onClick={() => dispatch(toggleTheme())}
      className="relative p-2 rounded-xl bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 border border-surface-200 dark:border-surface-700 transition-all duration-300 group"
      aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="relative w-5 h-5">
        <HiSun
          className={`absolute inset-0 w-5 h-5 text-amber-500 transition-all duration-300 ${
            mode === 'light' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'
          }`}
        />
        <HiMoon
          className={`absolute inset-0 w-5 h-5 text-primary-400 transition-all duration-300 ${
            mode === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
          }`}
        />
      </div>
    </button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';
export default ThemeToggle;
