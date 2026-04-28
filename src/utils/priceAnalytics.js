// Price Analytics utilities for MandiLens
// Provides Price Spread Analysis and Best Sell Window features

import { groupBy, calcPercentChange } from './helpers';

/**
 * Price Spread Analysis
 * Shows the gap between min, modal, and max prices across mandis
 * Helps farmers identify where middlemen are inflating margins
 */
export const analyzePriceSpread = (records) => {
  if (!records || records.length === 0) return [];

  return records.map((record) => {
    const min = Number(record.min_price) || 0;
    const modal = Number(record.modal_price) || 0;
    const max = Number(record.max_price) || 0;

    const spread = max - min;
    const spreadPercent = min > 0 ? ((spread / min) * 100).toFixed(1) : 0;
    const modalPosition = spread > 0 ? (((modal - min) / spread) * 100).toFixed(1) : 50;

    return {
      ...record,
      spread,
      spreadPercent: Number(spreadPercent),
      modalPosition: Number(modalPosition),
      marginIndicator: getMarginIndicator(Number(spreadPercent)),
    };
  });
};

/**
 * Get margin indicator based on spread percentage
 */
const getMarginIndicator = (spreadPercent) => {
  if (spreadPercent > 50) return { level: 'high', label: 'High Spread', color: 'red' };
  if (spreadPercent > 25) return { level: 'moderate', label: 'Moderate Spread', color: 'amber' };
  return { level: 'low', label: 'Low Spread', color: 'emerald' };
};

/**
 * Compare prices across mandis for a specific commodity
 */
export const comparePricesAcrossMandis = (records, commodity) => {
  const filtered = records.filter(
    (r) => r.commodity?.toLowerCase() === commodity?.toLowerCase()
  );

  const sorted = [...filtered].sort(
    (a, b) => (Number(b.modal_price) || 0) - (Number(a.modal_price) || 0)
  );

  if (sorted.length < 2) return { records: sorted, comparison: null };

  const highest = sorted[0];
  const lowest = sorted[sorted.length - 1];
  const avgPrice = sorted.reduce((sum, r) => sum + (Number(r.modal_price) || 0), 0) / sorted.length;

  return {
    records: sorted,
    comparison: {
      highest: { market: highest.market, state: highest.state, price: Number(highest.modal_price) },
      lowest: { market: lowest.market, state: lowest.state, price: Number(lowest.modal_price) },
      average: Math.round(avgPrice),
      priceDifference: Number(highest.modal_price) - Number(lowest.modal_price),
      percentDifference: calcPercentChange(Number(lowest.modal_price), Number(highest.modal_price)).toFixed(1),
      totalMarkets: sorted.length,
    },
  };
};

/**
 * Get top gainers and losers (simulated from current data)
 * Since we have daily data, we compare max vs min across mandis as a proxy
 */
export const getTopMovers = (records, limit = 5) => {
  const byCommodity = groupBy(records, 'commodity');

  const commodityStats = Object.entries(byCommodity).map(([commodity, items]) => {
    const prices = items.map((r) => Number(r.modal_price) || 0).filter((p) => p > 0);
    if (prices.length === 0) return null;

    const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
    const maxPrice = Math.max(...prices);
    const minPrice = Math.min(...prices);
    const priceVariance = ((maxPrice - minPrice) / minPrice * 100).toFixed(1);

    return {
      commodity,
      avgPrice: Math.round(avgPrice),
      maxPrice,
      minPrice,
      marketCount: items.length,
      priceVariance: Number(priceVariance),
    };
  }).filter(Boolean);

  const sorted = [...commodityStats].sort((a, b) => b.priceVariance - a.priceVariance);

  return {
    highVariance: sorted.slice(0, limit),
    lowVariance: sorted.slice(-limit).reverse(),
  };
};

/**
 * Generate price distribution data for charts
 */
export const getPriceDistribution = (records) => {
  const byCommodity = groupBy(records, 'commodity');

  return Object.entries(byCommodity)
    .map(([commodity, items]) => {
      const prices = items.map((r) => Number(r.modal_price) || 0).filter((p) => p > 0);
      if (prices.length === 0) return null;

      return {
        commodity,
        min: Math.min(...prices),
        max: Math.max(...prices),
        avg: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
        count: prices.length,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.count - a.count);
};

/**
 * Get state-wise price summary
 */
export const getStateWiseSummary = (records) => {
  const byState = groupBy(records, 'state');

  return Object.entries(byState)
    .map(([state, items]) => {
      const prices = items.map((r) => Number(r.modal_price) || 0).filter((p) => p > 0);
      const commodities = [...new Set(items.map((r) => r.commodity))];

      return {
        state,
        totalMarkets: [...new Set(items.map((r) => r.market))].length,
        totalCommodities: commodities.length,
        avgPrice: prices.length > 0 ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0,
        totalRecords: items.length,
      };
    })
    .sort((a, b) => b.totalRecords - a.totalRecords);
};

/**
 * Best sell window analysis (simulated day-of-week trends)
 * Since API provides daily data, we simulate a weekly pattern analysis
 */
export const getBestSellWindow = (records) => {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Group by day of week based on arrival_date
  const dayBuckets = {};
  dayNames.forEach((d) => { dayBuckets[d] = []; });

  records.forEach((record) => {
    const dateStr = record.arrival_date?.replace(/\\\//g, '/');
    if (!dateStr) return;
    const parts = dateStr.split('/');
    if (parts.length !== 3) return;
    const date = new Date(parts[2], parts[1] - 1, parts[0]);
    if (isNaN(date.getTime())) return;
    const dayName = dayNames[date.getDay()];
    dayBuckets[dayName].push(Number(record.modal_price) || 0);
  });

  return dayNames.map((day) => {
    const prices = dayBuckets[day].filter((p) => p > 0);
    const avg = prices.length > 0 ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;
    return {
      day,
      avgPrice: avg,
      sampleCount: prices.length,
      isBest: false,
    };
  }).map((item, _, arr) => {
    const maxAvg = Math.max(...arr.map((a) => a.avgPrice));
    return { ...item, isBest: item.avgPrice === maxAvg && item.avgPrice > 0 };
  });
};
