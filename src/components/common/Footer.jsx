import React from 'react';
import { HiHeart } from 'react-icons/hi2';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-surface-200/50 dark:border-surface-800/50 bg-white/50 dark:bg-surface-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center">
              <span className="text-white font-bold text-xs">M</span>
            </div>
            <span className="text-sm font-semibold gradient-text">MandiLens</span>
          </div>

          <p className="text-xs text-surface-400 dark:text-surface-500 flex items-center gap-1">
            Built with <HiHeart className="w-3.5 h-3.5 text-red-400" /> for Indian Farmers
          </p>

          <p className="text-xs text-surface-400 dark:text-surface-500">
            Data source:{' '}
            <a
              href="https://data.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-500 hover:text-primary-400 transition-colors"
            >
              data.gov.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
