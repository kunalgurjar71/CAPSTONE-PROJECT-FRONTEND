import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBulkPrices } from '../features/market/marketSlice';
import PriceComparisonChart from '../components/market/PriceComparisonChart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { ErrorFallback } from '../components/common/ErrorFallback';
import { analyzePriceSpread, getBestSellWindow } from '../utils/priceAnalytics';
import { formatPrice } from '../utils/helpers';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { HiScale, HiLightBulb } from 'react-icons/hi2';

const ComparisonPage = () => {
  const dispatch = useDispatch();
  const { bulkData, bulkLoading, bulkError } = useSelector((state) => state.market);
  const [selectedCommodity, setSelectedCommodity] = useState('');

  useEffect(() => {
    if (!bulkData.length) {
      dispatch(fetchBulkPrices(500));
    }
  }, [dispatch, bulkData.length]);

  // Set default commodity once data loads
  useEffect(() => {
    if (bulkData.length > 0 && !selectedCommodity) {
      const commodities = [...new Set(bulkData.map((r) => r.commodity))];
      if (commodities.length > 0) setSelectedCommodity(commodities[0]);
    }
  }, [bulkData, selectedCommodity]);

  // Price Spread Analysis
  const spreadData = useMemo(() => {
    if (!selectedCommodity || !bulkData.length) return [];
    const filtered = bulkData.filter(
      (r) => r.commodity?.toLowerCase() === selectedCommodity?.toLowerCase()
    );
    return analyzePriceSpread(filtered).slice(0, 10);
  }, [bulkData, selectedCommodity]);

  // Best Sell Window
  const sellWindowData = useMemo(() => {
    if (!bulkData.length) return [];
    return getBestSellWindow(bulkData);
  }, [bulkData]);

  if (bulkLoading && !bulkData.length) {
    return (
      <div className="page-container">
        <LoadingSpinner text="Loading comparison data..." />
      </div>
    );
  }

  if (bulkError) {
    return (
      <div className="page-container">
        <ErrorFallback
          error={{ message: bulkError }}
          resetError={() => dispatch(fetchBulkPrices(500))}
        />
      </div>
    );
  }

  return (
    <div className="page-container space-y-6 animate-fade-in">
      <div>
        <h1 className="page-title flex items-center gap-2">
          <HiScale className="w-7 h-7 text-emerald-500" />
          Price Comparison & Analysis
        </h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Compare prices across mandis and analyze market trends
        </p>
      </div>

      {/* Cross-Market Comparison */}
      <PriceComparisonChart
        data={bulkData}
        selectedCommodity={selectedCommodity}
        onCommodityChange={setSelectedCommodity}
      />

      {/* Price Spread Analyzer */}
      {spreadData.length > 0 && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-1">
            <HiLightBulb className="w-5 h-5 text-amber-500" />
            <h3 className="section-title">Price Spread Analyzer</h3>
          </div>
          <p className="text-xs text-surface-400 dark:text-surface-500 mb-4">
            Identifies margins between min and max prices — large spreads may indicate middleman inflation
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface-50 dark:bg-surface-800/50">
                  <th className="px-4 py-2.5 text-left text-xs font-semibold text-surface-500 uppercase">Market</th>
                  <th className="px-4 py-2.5 text-left text-xs font-semibold text-surface-500 uppercase">State</th>
                  <th className="px-4 py-2.5 text-right text-xs font-semibold text-surface-500 uppercase">Min</th>
                  <th className="px-4 py-2.5 text-right text-xs font-semibold text-surface-500 uppercase">Modal</th>
                  <th className="px-4 py-2.5 text-right text-xs font-semibold text-surface-500 uppercase">Max</th>
                  <th className="px-4 py-2.5 text-right text-xs font-semibold text-surface-500 uppercase">Spread</th>
                  <th className="px-4 py-2.5 text-center text-xs font-semibold text-surface-500 uppercase">Indicator</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {spreadData.map((item, idx) => (
                  <tr key={idx} className="hover:bg-surface-50 dark:hover:bg-surface-800/30 transition-colors">
                    <td className="px-4 py-2.5 font-medium text-surface-800 dark:text-surface-200">
                      {item.market}
                    </td>
                    <td className="px-4 py-2.5 text-surface-500">{item.state}</td>
                    <td className="px-4 py-2.5 text-right text-emerald-600 dark:text-emerald-400 font-medium">
                      {formatPrice(item.min_price)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-bold text-surface-900 dark:text-white">
                      {formatPrice(item.modal_price)}
                    </td>
                    <td className="px-4 py-2.5 text-right text-red-600 dark:text-red-400 font-medium">
                      {formatPrice(item.max_price)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold">
                      {item.spreadPercent}%
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={`badge-${item.marginIndicator?.color || 'amber'}`}>
                        {item.marginIndicator?.label || 'N/A'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Best Sell Window */}
      {sellWindowData.length > 0 && (
        <div className="glass-card p-6">
          <h3 className="section-title mb-1">Best Sell Window</h3>
          <p className="text-xs text-surface-400 dark:text-surface-500 mb-4">
            Average modal prices by day of week — find the best day to sell
          </p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sellWindowData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                tickFormatter={(v) => `₹${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
              />
              <Tooltip
                formatter={(val) => [`₹${Number(val).toLocaleString('en-IN')}`, 'Avg Price']}
                contentStyle={{
                  borderRadius: '12px',
                  border: 'none',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="avgPrice" radius={[6, 6, 0, 0]}>
                {sellWindowData.map((entry, idx) => (
                  <Cell
                    key={idx}
                    fill={entry.isBest ? '#059669' : '#6366f1'}
                    opacity={entry.isBest ? 1 : 0.6}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-2 mt-3 text-xs text-surface-400">
            <div className="w-3 h-3 rounded bg-emerald-600" />
            <span>Best day to sell (highest average price)</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComparisonPage;
