import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, clearFilters, setPage } from '../../features/market/marketSlice';
import { INDIAN_STATES, POPULAR_COMMODITIES } from '../../utils/constants';
import { HiFunnel, HiXMark } from 'react-icons/hi2';

const MarketFilters = React.memo(({ onClose }) => {
  const dispatch = useDispatch();
  const { filters, availableStates, availableCommodities } = useSelector((state) => state.market);

  const handleFilterChange = useCallback((key, value) => {
    dispatch(setFilters({ [key]: value }));
    dispatch(setPage(1));
  }, [dispatch]);

  const handleClear = useCallback(() => {
    dispatch(clearFilters());
  }, [dispatch]);

  const stateOptions = availableStates.length > 0 ? availableStates : INDIAN_STATES;
  const commodityOptions = availableCommodities.length > 0 ? availableCommodities : POPULAR_COMMODITIES;

  const hasActiveFilters = filters.state || filters.commodity;

  return (
    <div className="glass-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HiFunnel className="w-4 h-4 text-primary-500" />
          <h3 className="text-sm font-semibold text-surface-800 dark:text-surface-200">Filters</h3>
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={handleClear}
              className="text-xs text-red-500 hover:text-red-600 font-medium"
            >
              Clear All
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-surface-200 dark:hover:bg-surface-700 lg:hidden"
            >
              <HiXMark className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {/* State Filter */}
        <div>
          <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">
            State
          </label>
          <select
            id="filter-state"
            value={filters.state}
            onChange={(e) => handleFilterChange('state', e.target.value)}
            className="select-field"
          >
            <option value="">All States</option>
            {stateOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Commodity Filter */}
        <div>
          <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">
            Commodity
          </label>
          <select
            id="filter-commodity"
            value={filters.commodity}
            onChange={(e) => handleFilterChange('commodity', e.target.value)}
            className="select-field"
          >
            <option value="">All Commodities</option>
            {commodityOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">
            Sort By
          </label>
          <select
            id="filter-sort"
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="select-field"
          >
            <option value="commodity">Commodity Name</option>
            <option value="modal_price">Modal Price</option>
            <option value="min_price">Min Price</option>
            <option value="max_price">Max Price</option>
            <option value="state">State</option>
            <option value="market">Market</option>
          </select>
        </div>

        {/* Sort Order */}
        <div className="flex gap-2">
          <button
            onClick={() => handleFilterChange('sortOrder', 'asc')}
            className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
              filters.sortOrder === 'asc'
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
            }`}
          >
            ↑ Ascending
          </button>
          <button
            onClick={() => handleFilterChange('sortOrder', 'desc')}
            className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
              filters.sortOrder === 'desc'
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
            }`}
          >
            ↓ Descending
          </button>
        </div>
      </div>
    </div>
  );
});

MarketFilters.displayName = 'MarketFilters';
export default MarketFilters;
