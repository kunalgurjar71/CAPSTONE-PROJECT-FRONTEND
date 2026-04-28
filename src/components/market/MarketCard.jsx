import React from 'react';
import { formatPrice } from '../../utils/helpers';
import { HiStar } from 'react-icons/hi2';
import { useDispatch } from 'react-redux';
import { addToWatchlist } from '../../features/watchlist/watchlistSlice';

const MarketCard = React.memo(({ record }) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToWatchlist({
      commodity: record.commodity,
      market: record.market,
      state: record.state,
      district: record.district,
      lastPrice: record.modal_price,
    }));
  };

  const spread = record.max_price - record.min_price;
  const spreadPct = record.min_price > 0 ? ((spread / record.min_price) * 100).toFixed(1) : 0;

  return (
    <div className="glass-card-hover p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-sm font-semibold text-surface-800 dark:text-surface-200">
            {record.commodity}
          </h4>
          <p className="text-[11px] text-surface-400 mt-0.5">
            {record.market}, {record.state}
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-surface-300 hover:text-amber-500 transition-all"
        >
          <HiStar className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xl font-bold text-surface-900 dark:text-white mb-2">
        {formatPrice(record.modal_price)}
      </p>

      <div className="flex gap-3 text-[11px]">
        <span className="text-emerald-600 dark:text-emerald-400">
          Min: {formatPrice(record.min_price)}
        </span>
        <span className="text-red-600 dark:text-red-400">
          Max: {formatPrice(record.max_price)}
        </span>
      </div>

      <div className="mt-2 h-1 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-red-400 rounded-full"
          style={{ width: `${Math.min(Number(spreadPct) * 2, 100)}%` }}
        />
      </div>
    </div>
  );
});

MarketCard.displayName = 'MarketCard';
export default MarketCard;
