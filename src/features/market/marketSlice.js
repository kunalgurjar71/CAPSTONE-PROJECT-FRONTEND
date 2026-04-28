// Market Slice - Core data management for mandi prices
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchMarketPrices, fetchBulkData } from '../../services/api';
import { RECORDS_PER_PAGE, CACHE_TTL } from '../../utils/constants';
import { isValidRecord, normalizeName } from '../../utils/helpers';

// Async thunk: Fetch paginated market prices
export const fetchPrices = createAsyncThunk(
  'market/fetchPrices',
  async (params = {}, { rejectWithValue }) => {
    try {
      const data = await fetchMarketPrices(params);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to fetch market prices'
      );
    }
  }
);

// Async thunk: Fetch bulk data for analytics/charts
export const fetchBulkPrices = createAsyncThunk(
  'market/fetchBulkPrices',
  async (limit = 500, { rejectWithValue }) => {
    try {
      const data = await fetchBulkData(limit);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to fetch bulk data'
      );
    }
  }
);

const initialState = {
  records: [],
  filteredRecords: [],
  loading: false,
  error: null,
  filters: {
    state: '',
    commodity: '',
    district: '',
    market: '',
    search: '',
    sortBy: 'commodity',
    sortOrder: 'asc',
  },
  pagination: {
    page: 1,
    limit: RECORDS_PER_PAGE,
    total: 0,
  },
  lastFetched: null,
  // Bulk data for analytics
  bulkData: [],
  bulkLoading: false,
  bulkError: null,
  bulkLastFetched: null,
  // Derived data caches
  availableStates: [],
  availableCommodities: [],
};

const marketSlice = createSlice({
  name: 'market',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = { ...initialState.filters };
      state.pagination.page = 1;
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.filters.search = action.payload;
      state.pagination.page = 1;
    },
    setSortBy: (state, action) => {
      const { field, order } = action.payload;
      state.filters.sortBy = field;
      state.filters.sortOrder = order || (state.filters.sortBy === field && state.filters.sortOrder === 'asc' ? 'desc' : 'asc');
    },
    filterRecordsLocally: (state) => {
      let filtered = [...state.records];
      const { search } = state.filters;

      if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(
          (r) =>
            r.commodity?.toLowerCase().includes(searchLower) ||
            r.market?.toLowerCase().includes(searchLower) ||
            r.state?.toLowerCase().includes(searchLower) ||
            r.district?.toLowerCase().includes(searchLower)
        );
      }

      // Sort
      const { sortBy, sortOrder } = state.filters;
      filtered.sort((a, b) => {
        let aVal = a[sortBy];
        let bVal = b[sortBy];

        if (['min_price', 'max_price', 'modal_price'].includes(sortBy)) {
          aVal = Number(aVal) || 0;
          bVal = Number(bVal) || 0;
        } else {
          aVal = String(aVal || '').toLowerCase();
          bVal = String(bVal || '').toLowerCase();
        }

        if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });

      state.filteredRecords = filtered;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchPrices
      .addCase(fetchPrices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPrices.fulfilled, (state, action) => {
        const { records, total } = action.payload;
        state.records = records.filter(isValidRecord).map((r) => ({
          ...r,
          commodity: normalizeName(r.commodity),
          market: normalizeName(r.market),
          state: normalizeName(r.state),
          min_price: Number(r.min_price) || 0,
          max_price: Number(r.max_price) || 0,
          modal_price: Number(r.modal_price) || 0,
        }));
        state.filteredRecords = state.records;
        state.pagination.total = total;
        state.loading = false;
        state.lastFetched = new Date().toISOString();

        // Extract available options
        state.availableStates = [...new Set(state.records.map((r) => r.state))].sort();
        state.availableCommodities = [...new Set(state.records.map((r) => r.commodity))].sort();
      })
      .addCase(fetchPrices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'An error occurred';
      })
      // fetchBulkPrices
      .addCase(fetchBulkPrices.pending, (state) => {
        state.bulkLoading = true;
        state.bulkError = null;
      })
      .addCase(fetchBulkPrices.fulfilled, (state, action) => {
        state.bulkData = action.payload.records.filter(isValidRecord).map((r) => ({
          ...r,
          commodity: normalizeName(r.commodity),
          market: normalizeName(r.market),
          state: normalizeName(r.state),
          min_price: Number(r.min_price) || 0,
          max_price: Number(r.max_price) || 0,
          modal_price: Number(r.modal_price) || 0,
        }));
        state.bulkLoading = false;
        state.bulkLastFetched = new Date().toISOString();
      })
      .addCase(fetchBulkPrices.rejected, (state, action) => {
        state.bulkLoading = false;
        state.bulkError = action.payload || 'Failed to load analytics data';
      });
  },
});

export const {
  setFilters,
  clearFilters,
  setPage,
  setSearchQuery,
  setSortBy,
  filterRecordsLocally,
} = marketSlice.actions;

export default marketSlice.reducer;
