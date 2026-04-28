import React, { useState, useCallback } from 'react';
import { HiMagnifyingGlass, HiXMark } from 'react-icons/hi2';

const SearchBar = React.memo(({ value, onChange, placeholder = 'Search commodities, markets, states...', className = '' }) => {
  const [focused, setFocused] = useState(false);

  const handleClear = useCallback(() => {
    onChange('');
  }, [onChange]);

  return (
    <div className={`relative ${className}`}>
      <div
        className={`relative flex items-center transition-all duration-300 ${
          focused ? 'ring-2 ring-primary-400/50' : ''
        } rounded-xl`}
      >
        <HiMagnifyingGlass
          className={`absolute left-3.5 w-4.5 h-4.5 transition-colors duration-200 ${
            focused ? 'text-primary-500' : 'text-surface-400'
          }`}
        />
        <input
          id="search-input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="input-field pl-10 pr-10"
        />
        {value && (
          <button
            onClick={handleClear}
            className="absolute right-3 p-0.5 rounded-full hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors"
            aria-label="Clear search"
          >
            <HiXMark className="w-4 h-4 text-surface-400" />
          </button>
        )}
      </div>
    </div>
  );
});

SearchBar.displayName = 'SearchBar';
export default SearchBar;
