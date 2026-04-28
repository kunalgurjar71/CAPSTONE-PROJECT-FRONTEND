import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPrices, fetchBulkPrices, setFilters, setPage } from '../features/market/marketSlice';
import { AUTO_REFRESH_INTERVAL } from '../utils/constants';

/**
 * Custom hook for market data fetching and management
 * Handles auto-refresh, filtering, and pagination
 */
const useMarketData = (autoRefresh = false) => {
  const dispatch = useDispatch();
  const {
    records,
    filteredRecords,
    loading,
    error,
    filters,
    pagination,
    lastFetched,
    bulkData,
    bulkLoading,
  } = useSelector((state) => state.market);

  // Fetch paginated data
  const loadPrices = useCallback(() => {
    dispatch(
      fetchPrices({
        offset: (pagination.page - 1) * pagination.limit,
        limit: pagination.limit,
        state: filters.state,
        commodity: filters.commodity,
      })
    );
  }, [dispatch, pagination.page, pagination.limit, filters.state, filters.commodity]);

  // Fetch bulk data for analytics
  const loadBulkData = useCallback(() => {
    dispatch(fetchBulkPrices(500));
  }, [dispatch]);

  // Update filters
  const updateFilters = useCallback(
    (newFilters) => {
      dispatch(setFilters(newFilters));
      dispatch(setPage(1));
    },
    [dispatch]
  );

  // Change page
  const changePage = useCallback(
    (page) => {
      dispatch(setPage(page));
    },
    [dispatch]
  );

  // Auto-refresh timer
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      loadPrices();
    }, AUTO_REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [autoRefresh, loadPrices]);

  return {
    records,
    filteredRecords,
    loading,
    error,
    filters,
    pagination,
    lastFetched,
    bulkData,
    bulkLoading,
    loadPrices,
    loadBulkData,
    updateFilters,
    changePage,
  };
};

export default useMarketData;
