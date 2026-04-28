import React, { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { formatPrice, formatDate } from '../../utils/helpers';
import { addToWatchlist } from '../../features/watchlist/watchlistSlice';
import { HiStar, HiChevronUpDown } from 'react-icons/hi2';

const MarketTable = React.memo(({ records, onSort, sortBy, sortOrder }) => {
  const dispatch = useDispatch();

  const handleAddToWatchlist = useCallback((record) => {
    dispatch(addToWatchlist({
      commodity: record.commodity,
      market: record.market,
      state: record.state,
      district: record.district,
      lastPrice: record.modal_price,
    }));
  }, [dispatch]);

  const columns = [
    { key: 'commodity', label: 'Commodity' },
    { key: 'market', label: 'Market' },
    { key: 'state', label: 'State' },
    { key: 'min_price', label: 'Min Price' },
    { key: 'modal_price', label: 'Modal Price' },
    { key: 'max_price', label: 'Max Price' },
    { key: 'arrival_date', label: 'Date' },
  ];

  if (!records?.length) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-4xl mb-3">📊</p>
        <p className="text-surface-500 dark:text-surface-400">No records found matching your criteria</p>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-surface-50 dark:bg-surface-800/50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => onSort?.(col.key)}
                  className="px-4 py-3 text-left text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider cursor-pointer hover:text-primary-500 transition-colors select-none"
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {sortBy === col.key && (
                      <span className="text-primary-500 text-[10px]">
                        {sortOrder === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                    {sortBy !== col.key && (
                      <HiChevronUpDown className="w-3 h-3 opacity-30" />
                    )}
                  </div>
                </th>
              ))}
              <th className="px-4 py-3 text-right text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
            {records.map((record, idx) => {
              const spread = record.max_price - record.min_price;
              const spreadPct = record.min_price > 0 ? ((spread / record.min_price) * 100).toFixed(0) : 0;

              return (
                <tr
                  key={`${record.commodity}-${record.market}-${idx}`}
                  className="hover:bg-surface-50 dark:hover:bg-surface-800/30 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-surface-900 dark:text-white">
                        {record.commodity}
                      </p>
                      <p className="text-[11px] text-surface-400">{record.variety}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-surface-700 dark:text-surface-300">
                    {record.market}
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm text-surface-700 dark:text-surface-300">{record.state}</p>
                      <p className="text-[11px] text-surface-400">{record.district}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {formatPrice(record.min_price)}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-bold text-surface-900 dark:text-white">
                      {formatPrice(record.modal_price)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400">
                    {formatPrice(record.max_price)}
                  </td>
                  <td className="px-4 py-3 text-xs text-surface-500 dark:text-surface-400">
                    {formatDate(record.arrival_date)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleAddToWatchlist(record)}
                      className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-surface-300 hover:text-amber-500 transition-all"
                      title="Add to Watchlist"
                    >
                      <HiStar className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
});

MarketTable.displayName = 'MarketTable';
export default MarketTable;
