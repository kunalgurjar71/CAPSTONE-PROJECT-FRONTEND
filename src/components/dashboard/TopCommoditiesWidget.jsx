import React, { useMemo } from 'react';
import { formatPrice } from '../../utils/helpers';
import { getTopMovers } from '../../utils/priceAnalytics';
import { HiArrowTrendingUp, HiArrowTrendingDown } from 'react-icons/hi2';

const TopCommoditiesWidget = React.memo(({ data }) => {
  const movers = useMemo(() => getTopMovers(data, 5), [data]);

  return (
    <div className="glass-card p-6">
      <h3 className="section-title mb-4">Price Movers</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* High Variance */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <HiArrowTrendingUp className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
              Highest Price Variance
            </span>
          </div>
          <div className="space-y-2">
            {movers.highVariance.map((item, idx) => (
              <div
                key={item.commodity}
                className="flex items-center justify-between p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-surface-800 dark:text-surface-200">
                      {item.commodity}
                    </p>
                    <p className="text-[11px] text-surface-400">
                      {item.marketCount} markets
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-surface-900 dark:text-white">
                    {formatPrice(item.avgPrice)}
                  </p>
                  <span className="badge-amber text-[10px]">±{item.priceVariance}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Variance - Stable */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <HiArrowTrendingDown className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
              Most Stable Prices
            </span>
          </div>
          <div className="space-y-2">
            {movers.lowVariance.map((item, idx) => (
              <div
                key={item.commodity}
                className="flex items-center justify-between p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-surface-800 dark:text-surface-200">
                      {item.commodity}
                    </p>
                    <p className="text-[11px] text-surface-400">
                      {item.marketCount} markets
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-surface-900 dark:text-white">
                    {formatPrice(item.avgPrice)}
                  </p>
                  <span className="badge-green text-[10px]">±{item.priceVariance}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

TopCommoditiesWidget.displayName = 'TopCommoditiesWidget';
export default TopCommoditiesWidget;
