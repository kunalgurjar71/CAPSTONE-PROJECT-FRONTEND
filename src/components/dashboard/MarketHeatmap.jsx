import React, { useMemo } from 'react';
import { getStateWiseSummary } from '../../utils/priceAnalytics';
import { formatPrice } from '../../utils/helpers';

const MarketHeatmap = React.memo(({ data }) => {
  const stateData = useMemo(() => getStateWiseSummary(data).slice(0, 12), [data]);

  const maxRecords = useMemo(
    () => Math.max(...stateData.map((s) => s.totalRecords), 1),
    [stateData]
  );

  if (!stateData.length) {
    return (
      <div className="glass-card p-6">
        <h3 className="section-title mb-4">State-wise Market Activity</h3>
        <div className="flex items-center justify-center h-40 text-surface-400 text-sm">
          No state data available
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <h3 className="section-title mb-1">State-wise Market Activity</h3>
      <p className="text-xs text-surface-400 dark:text-surface-500 mb-4">
        Top reporting states by number of price entries
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {stateData.map((state, index) => {
          const intensity = state.totalRecords / maxRecords;
          const hue = 145; // green
          const sat = 60 + intensity * 30;
          const light = 85 - intensity * 40;

          return (
            <div
              key={state.state}
              className="relative p-3 rounded-xl border border-surface-200/50 dark:border-surface-700/50 hover:scale-105 transition-transform duration-200 cursor-default overflow-hidden"
              style={{
                background: `hsla(${hue}, ${sat}%, ${light}%, ${0.15 + intensity * 0.2})`,
              }}
            >
              <div
                className="absolute inset-0 opacity-10 rounded-xl"
                style={{
                  background: `linear-gradient(135deg, hsla(${hue}, ${sat}%, ${light}%, 0.3), transparent)`,
                }}
              />
              <p className="text-xs font-semibold text-surface-800 dark:text-surface-200 relative z-10 truncate">
                {state.state}
              </p>
              <p className="text-lg font-bold text-surface-900 dark:text-white relative z-10">
                {state.totalMarkets}
              </p>
              <p className="text-[10px] text-surface-500 dark:text-surface-400 relative z-10">
                {state.totalCommodities} crops · {formatPrice(state.avgPrice)} avg
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
});

MarketHeatmap.displayName = 'MarketHeatmap';
export default MarketHeatmap;
