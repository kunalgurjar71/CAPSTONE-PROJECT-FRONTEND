// Utility helper functions for MandiLens

/**
 * Format price in Indian Rupee notation
 */
export const formatPrice = (price) => {
  if (price == null || isNaN(price)) return '₹ N/A';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

/**
 * Format large numbers in Indian notation (lakhs, crores)
 */
export const formatNumber = (num) => {
  if (num == null || isNaN(num)) return 'N/A';
  return new Intl.NumberFormat('en-IN').format(num);
};

/**
 * Parse date from DD/MM/YYYY format
 */
export const parseMandiDate = (dateStr) => {
  if (!dateStr) return null;
  const cleaned = dateStr.replace(/\\\//g, '/').replace(/\//g, '/');
  const parts = cleaned.split('/');
  if (parts.length !== 3) return null;
  const [day, month, year] = parts;
  return new Date(year, month - 1, day);
};

/**
 * Format date for display
 */
export const formatDate = (dateStr) => {
  const date = typeof dateStr === 'string' ? parseMandiDate(dateStr) : dateStr;
  if (!date || isNaN(date.getTime())) return 'N/A';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Normalize commodity name
 */
export const normalizeName = (name) => {
  if (!name) return '';
  return name.trim().replace(/\s+/g, ' ');
};

/**
 * Calculate percentage change
 */
export const calcPercentChange = (oldVal, newVal) => {
  if (!oldVal || oldVal === 0) return 0;
  return ((newVal - oldVal) / oldVal) * 100;
};

/**
 * Get price trend indicator
 */
export const getPriceTrend = (change) => {
  if (change > 5) return { label: 'Rising', color: 'emerald', icon: '↑' };
  if (change < -5) return { label: 'Falling', color: 'red', icon: '↓' };
  return { label: 'Stable', color: 'amber', icon: '→' };
};

/**
 * Generate a unique ID
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Safely get from localStorage
 */
export const getFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

/**
 * Safely set to localStorage
 */
export const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('localStorage write failed:', e);
  }
};

/**
 * Remove from localStorage
 */
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.warn('localStorage remove failed:', e);
  }
};

/**
 * Truncate text with ellipsis
 */
export const truncate = (str, maxLen = 30) => {
  if (!str) return '';
  return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;
};

/**
 * Validate that a record has required price data
 */
export const isValidRecord = (record) => {
  return (
    record &&
    record.commodity &&
    record.market &&
    record.state &&
    record.modal_price != null &&
    !isNaN(record.modal_price)
  );
};

/**
 * Group records by a key
 */
export const groupBy = (arr, key) => {
  return arr.reduce((acc, item) => {
    const group = item[key] || 'Unknown';
    if (!acc[group]) acc[group] = [];
    acc[group].push(item);
    return acc;
  }, {});
};

/**
 * Get relative time string
 */
export const getRelativeTime = (date) => {
  const now = new Date();
  const diff = now - new Date(date);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
};

/**
 * Clamp a number between min and max
 */
export const clamp = (num, min, max) => Math.min(Math.max(num, min), max);
