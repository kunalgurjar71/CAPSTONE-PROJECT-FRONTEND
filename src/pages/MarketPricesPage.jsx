import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPrices, setSearchQuery, setSortBy, filterRecordsLocally } from '../features/market/marketSlice';
import useDebounce from '../hooks/useDebounce';
import MarketTable from '../components/market/MarketTable';
import MarketFilters from '../components/market/MarketFilters';
import MarketCard from '../components/market/MarketCard';
import SearchBar from '../components/common/SearchBar';
import Pagination from '../components/common/Pagination';
import LoadingSpinner, { ShimmerTable } from '../components/common/LoadingSpinner';
import { ErrorFallback } from '../components/common/ErrorFallback';
import { getRelativeTime } from '../utils/helpers';
import {
  HiBuildingStorefront,
  HiArrowPath,
  HiFunnel,
  HiTableCells,
  HiSquares2X2,
} from 'react-icons/hi2';

const MarketPricesPage = () => {
  const dispatch = useDispatch();
  const {
    records,
    filteredRecords,
    loading,
    error,
    filters,
    pagination,
    lastFetched,
  } = useSelector((state) => state.market);

  const [searchInput, setSearchInput] = useState(filters.search || '');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'
  const debouncedSearch = useDebounce(searchInput, 300);

  // Fetch data on mount and when filters change
  useEffect(() => {
    dispatch(
      fetchPrices({
        offset: (pagination.page - 1) * pagination.limit,
        limit: pagination.limit,
        state: filters.state,
        commodity: filters.commodity,
      })
    );
  }, [dispatch, pagination.page, pagination.limit, filters.state, filters.commodity]);

  // Apply local search filter with debounce
  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch));
    dispatch(filterRecordsLocally());
  }, [debouncedSearch, dispatch]);

  // Re-filter when sort changes
  useEffect(() => {
    dispatch(filterRecordsLocally());
  }, [filters.sortBy, filters.sortOrder, dispatch]);

  const handleSort = useCallback((field) => {
    dispatch(setSortBy({ field }));
  }, [dispatch]);

  const handlePageChange = useCallback((page) => {
    dispatch({ type: 'market/setPage', payload: page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [dispatch]);

  const handleRefresh = useCallback(() => {
    dispatch(
      fetchPrices({
        offset: (pagination.page - 1) * pagination.limit,
        limit: pagination.limit,
        state: filters.state,
        commodity: filters.commodity,
      })
    );
  }, [dispatch, pagination, filters]);

  const displayRecords = useMemo(() => {
    return filteredRecords.length > 0 ? filteredRecords : records;
  }, [filteredRecords, records]);

  return (
    <div className="page-container space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title flex items-center gap-2">
            <HiBuildingStorefront className="w-7 h-7 text-primary-500" />
            Market Prices
          </h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            Browse real-time mandi commodity prices across India
          </p>
        </div>
        <div className="flex items-center gap-2">
          {lastFetched && (
            <span className="text-xs text-surface-400 hidden sm:inline">
              {getRelativeTime(lastFetched)}
            </span>
          )}
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="btn-secondary text-xs"
          >
            <HiArrowPath className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Controls bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <SearchBar
          value={searchInput}
          onChange={setSearchInput}
          className="flex-1"
        />
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary text-xs ${showFilters ? 'ring-2 ring-primary-400/50' : ''}`}
          >
            <HiFunnel className="w-4 h-4" />
            Filters
            {(filters.state || filters.commodity) && (
              <span className="w-2 h-2 rounded-full bg-primary-500" />
            )}
          </button>
          <div className="flex rounded-xl overflow-hidden border border-surface-200 dark:border-surface-700">
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 ${
                viewMode === 'table'
                  ? 'bg-primary-500 text-white'
                  : 'bg-surface-100 dark:bg-surface-800 text-surface-500'
              } transition-colors`}
            >
              <HiTableCells className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${
                viewMode === 'grid'
                  ? 'bg-primary-500 text-white'
                  : 'bg-surface-100 dark:bg-surface-800 text-surface-500'
              } transition-colors`}
            >
              <HiSquares2X2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex gap-6">
        {/* Filters sidebar */}
        {showFilters && (
          <div className="w-64 flex-shrink-0 hidden lg:block animate-slide-in-right">
            <MarketFilters />
          </div>
        )}

        {/* Mobile filter overlay */}
        {showFilters && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
            <div className="absolute right-0 top-0 h-full w-72 bg-white dark:bg-surface-900 p-4 animate-slide-in-right overflow-y-auto">
              <MarketFilters onClose={() => setShowFilters(false)} />
            </div>
          </div>
        )}

        {/* Data content */}
        <div className="flex-1 min-w-0">
          {error ? (
            <ErrorFallback error={{ message: error }} resetError={handleRefresh} />
          ) : loading ? (
            viewMode === 'table' ? (
              <ShimmerTable rows={8} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="shimmer-loading h-36 rounded-2xl" />
                ))}
              </div>
            )
          ) : viewMode === 'table' ? (
            <MarketTable
              records={displayRecords}
              onSort={handleSort}
              sortBy={filters.sortBy}
              sortOrder={filters.sortOrder}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {displayRecords.map((record, idx) => (
                <MarketCard key={`${record.commodity}-${record.market}-${idx}`} record={record} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && !error && (
            <Pagination
              totalItems={pagination.total}
              itemsPerPage={pagination.limit}
              currentPage={pagination.page}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketPricesPage;
