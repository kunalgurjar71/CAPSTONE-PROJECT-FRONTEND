// MandiLens Constants

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
export const API_KEY = import.meta.env.VITE_API_KEY;

export const RECORDS_PER_PAGE = 20;
export const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
export const DEBOUNCE_DELAY = 300; // ms
export const AUTO_REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minutes

export const MOCK_USERS = [
  { id: 1, username: 'farmer', password: 'farmer123', role: 'farmer', name: 'Rajesh Kumar', avatar: '👨‍🌾' },
  { id: 2, username: 'admin', password: 'admin123', role: 'admin', name: 'Priya Sharma', avatar: '👩‍💼' },
  { id: 3, username: 'demo', password: 'demo123', role: 'farmer', name: 'Demo User', avatar: '🌾' },
];

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Chandigarh', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry',
];

export const POPULAR_COMMODITIES = [
  'Wheat', 'Rice', 'Tomato', 'Onion', 'Potato', 'Maize', 'Cotton',
  'Soyabean', 'Groundnut', 'Mustard', 'Jowar(Sorghum)', 'Bajra(Pearl Millet)',
  'Tur (Arhar)', 'Moong(Green Gram)', 'Urad (Beans)', 'Chana(Gram)',
  'Garlic', 'Ginger(Green)', 'Capsicum', 'Brinjal', 'Cabbage',
  'Cauliflower', 'Green Chilli', 'Lemon', 'Apple', 'Banana', 'Mango',
];

export const PRICE_CHANGE_THRESHOLDS = {
  HIGH_INCREASE: 15,   // %
  MODERATE_INCREASE: 5,
  MODERATE_DECREASE: -5,
  HIGH_DECREASE: -15,
};

export const CHART_COLORS = [
  '#6366f1', '#059669', '#f59e0b', '#ef4444', '#8b5cf6',
  '#06b6d4', '#ec4899', '#14b8a6', '#f97316', '#3b82f6',
];

export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: 'dashboard' },
  { path: '/market', label: 'Market Prices', icon: 'market' },
  { path: '/comparison', label: 'Compare', icon: 'compare' },
  { path: '/watchlist', label: 'Watchlist', icon: 'watchlist' },
  { path: '/alerts', label: 'Alerts', icon: 'alerts' },
];
