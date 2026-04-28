// MandiLens API Service Layer
import axios from 'axios';
import { API_BASE_URL, API_KEY } from '../utils/constants';

// Create Axios instance with defaults
const mandiApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  params: {
    'api-key': API_KEY,
    format: 'json',
  },
});

// Response interceptor for error handling
mandiApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status;
      if (status === 429) {
        console.warn('API rate limit reached. Please wait before retrying.');
      } else if (status === 500) {
        console.error('Server error from data.gov.in API');
      }
    } else if (error.request) {
      console.error('Network error: No response received');
    }
    return Promise.reject(error);
  }
);

/**
 * Fetch market prices with filters and pagination
 */
export const fetchMarketPrices = async ({
  offset = 0,
  limit = 20,
  state = '',
  commodity = '',
  district = '',
  market = '',
} = {}) => {
  const params = { offset, limit };

  // Build filter params
  const filters = {};
  if (state) filters['state.keyword'] = state;
  if (commodity) filters['commodity'] = commodity;
  if (district) filters['district'] = district;
  if (market) filters['market'] = market;

  if (Object.keys(filters).length > 0) {
    // data.gov.in uses filters[field]=value format
    Object.entries(filters).forEach(([key, value]) => {
      params[`filters[${key}]`] = value;
    });
  }

  const response = await mandiApi.get('', { params });
  return {
    records: response.data.records || [],
    total: response.data.total || 0,
    count: response.data.count || 0,
    offset: Number(response.data.offset) || 0,
    limit: Number(response.data.limit) || limit,
  };
};

/**
 * Fetch larger dataset for analytics
 */
export const fetchBulkData = async (limit = 500) => {
  const response = await mandiApi.get('', {
    params: { limit },
  });
  return {
    records: response.data.records || [],
    total: response.data.total || 0,
  };
};

/**
 * Fetch unique commodity list from available data
 */
export const fetchDistinctValues = async (field = 'commodity', limit = 100) => {
  const response = await mandiApi.get('', {
    params: { limit },
  });
  const records = response.data.records || [];
  const values = [...new Set(records.map((r) => r[field]).filter(Boolean))].sort();
  return values;
};

export default mandiApi;
