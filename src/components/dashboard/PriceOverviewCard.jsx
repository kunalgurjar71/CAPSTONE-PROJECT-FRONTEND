import React from 'react';
import { formatPrice } from '../../utils/helpers';
import { HiArrowTrendingUp, HiArrowTrendingDown, HiMinus } from 'react-icons/hi2';

const PriceOverviewCard = React.memo(({ commodity, minPrice, maxPrice, modalPrice, market, state, spread }) => {
  const spreadPercent = minPrice > 0 ? (((maxPrice - minPrice) / minPrice) * 100).toFixed(1) : 0;

  return (
    <div className="glass-card-hover p-5 group">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-sm font-semibold text-surface-800 dark:text-surface-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {commodity}
          </h4>
          <p className="text-[11px] text-surface-400 dark:text-surface-500 mt-0.5">
            {market}, {state}
          </p>
        </div>
        <div className={`p-1.5 rounded-lg ${Number(spreadPercent) > 30 ? 'bg-red-50 dark:bg-red-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20'}`}>
          {Number(spreadPercent) > 30 ? (
            <HiArrowTrendingUp className="w-4 h-4 text-red-500" />
          ) : Number(spreadPercent) > 10 ? (
            <HiMinus className="w-4 h-4 text-amber-500" />
          ) : (
            <HiArrowTrendingDown className="w-4 h-4 text-emerald-500" />
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-surface-900 dark:text-white">
            {formatPrice(modalPrice)}
          </span>
          <span className="text-xs text-surface-400">/quintal</span>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-surface-400">Min: </span>
            <span className="font-medium text-emerald-600 dark:text-emerald-400">{formatPrice(minPrice)}</span>
          </div>
          <div>
            <span className="text-surface-400">Max: </span>
            <span className="font-medium text-red-600 dark:text-red-400">{formatPrice(maxPrice)}</span>
          </div>
        </div>

        {/* Price spread bar */}
        <div className="mt-2">
          <div className="flex justify-between text-[10px] text-surface-400 mb-1">
            <span>Price Spread</span>
            <span className={Number(spreadPercent) > 30 ? 'text-red-500' : 'text-emerald-500'}>
              {spreadPercent}%
            </span>
          </div>
          <div className="h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                Number(spreadPercent) > 30
                  ? 'bg-gradient-to-r from-red-400 to-red-500'
                  : Number(spreadPercent) > 15
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500'
                  : 'bg-gradient-to-r from-emerald-400 to-emerald-500'
              }`}
              style={{ width: `${Math.min(Number(spreadPercent), 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
});

PriceOverviewCard.displayName = 'PriceOverviewCard';
export default PriceOverviewCard;
