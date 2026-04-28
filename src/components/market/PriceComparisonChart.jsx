import React, { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from 'recharts';
import { CHART_COLORS, POPULAR_COMMODITIES } from '../../utils/constants';
import { comparePricesAcrossMandis } from '../../utils/priceAnalytics';
import { formatPrice } from '../../utils/helpers';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;

  return (
    <div className="glass-card p-3 text-xs shadow-xl !bg-white/95 dark:!bg-surface-800/95">
      <p className="font-semibold text-surface-700 dark:text-surface-200">{data.market}</p>
      <p className="text-surface-400">{data.state}</p>
      <div className="mt-2 space-y-1">
        <div className="flex justify-between gap-4">
          <span className="text-emerald-500">Min:</span>
          <span className="font-semibold">{formatPrice(data.min_price)}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-primary-500">Modal:</span>
          <span className="font-bold">{formatPrice(data.modal_price)}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-red-500">Max:</span>
          <span className="font-semibold">{formatPrice(data.max_price)}</span>
        </div>
      </div>
    </div>
  );
};

const PriceComparisonChart = React.memo(({ data, selectedCommodity, onCommodityChange }) => {
  const comparison = useMemo(() => {
    if (!selectedCommodity || !data?.length) return null;
    return comparePricesAcrossMandis(data, selectedCommodity);
  }, [data, selectedCommodity]);

  const chartData = useMemo(() => {
    if (!comparison?.records?.length) return [];
    return comparison.records.slice(0, 10).map((r) => ({
      market: r.market?.substring(0, 18) || 'Unknown',
      state: r.state,
      min_price: r.min_price,
      modal_price: r.modal_price,
      max_price: r.max_price,
    }));
  }, [comparison]);

  const commodities = useMemo(() => {
    if (!data?.length) return POPULAR_COMMODITIES.slice(0, 15);
    return [...new Set(data.map((r) => r.commodity))].sort();
  }, [data]);

  return (
    <div className="glass-card p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <h3 className="section-title">Cross-Market Price Comparison</h3>
        <select
          value={selectedCommodity}
          onChange={(e) => onCommodityChange(e.target.value)}
          className="select-field max-w-[220px]"
        >
          <option value="">Select Commodity</option>
          {commodities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {comparison?.comparison && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium uppercase">Lowest</p>
            <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300">{formatPrice(comparison.comparison.lowest.price)}</p>
            <p className="text-[10px] text-surface-400 truncate">{comparison.comparison.lowest.market}</p>
          </div>
          <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-900/20">
            <p className="text-[10px] text-primary-600 dark:text-primary-400 font-medium uppercase">Average</p>
            <p className="text-lg font-bold text-primary-700 dark:text-primary-300">{formatPrice(comparison.comparison.average)}</p>
            <p className="text-[10px] text-surface-400">{comparison.comparison.totalMarkets} markets</p>
          </div>
          <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20">
            <p className="text-[10px] text-red-600 dark:text-red-400 font-medium uppercase">Highest</p>
            <p className="text-lg font-bold text-red-700 dark:text-red-300">{formatPrice(comparison.comparison.highest.price)}</p>
            <p className="text-[10px] text-surface-400 truncate">{comparison.comparison.highest.market}</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20">
            <p className="text-[10px] text-amber-600 dark:text-amber-400 font-medium uppercase">Price Gap</p>
            <p className="text-lg font-bold text-amber-700 dark:text-amber-300">{formatPrice(comparison.comparison.priceDifference)}</p>
            <p className="text-[10px] text-surface-400">{comparison.comparison.percentDifference}% difference</p>
          </div>
        </div>
      )}

      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
            <XAxis
              dataKey="market"
              tick={{ fontSize: 10, fill: '#94a3b8' }}
              angle={-30}
              textAnchor="end"
              height={80}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              tickFormatter={(v) => `₹${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Bar dataKey="min_price" name="Min Price" fill="#34d399" radius={[2, 2, 0, 0]} />
            <Bar dataKey="modal_price" name="Modal Price" fill="#6366f1" radius={[2, 2, 0, 0]} />
            <Bar dataKey="max_price" name="Max Price" fill="#f87171" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-64 text-surface-400">
          {selectedCommodity ? 'No comparison data available' : 'Select a commodity to compare prices'}
        </div>
      )}
    </div>
  );
});

PriceComparisonChart.displayName = 'PriceComparisonChart';
export default PriceComparisonChart;
