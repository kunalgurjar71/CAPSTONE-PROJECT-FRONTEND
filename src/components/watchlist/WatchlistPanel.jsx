import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromWatchlist, clearWatchlist } from '../../features/watchlist/watchlistSlice';
import WatchlistItem from './WatchlistItem';
import { HiStar, HiTrash } from 'react-icons/hi2';

const WatchlistPanel = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.watchlist);

  const handleRemove = (id) => {
    dispatch(removeFromWatchlist(id));
  };

  const handleClearAll = () => {
    if (window.confirm('Remove all items from your watchlist?')) {
      dispatch(clearWatchlist());
    }
  };

  if (items.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center">
          <HiStar className="w-10 h-10 text-amber-400" />
        </div>
        <h3 className="text-lg font-semibold text-surface-800 dark:text-surface-200 mb-2">
          Your Watchlist is Empty
        </h3>
        <p className="text-sm text-surface-400 dark:text-surface-500 max-w-sm mx-auto">
          Start adding your favorite commodities and markets from the Market Prices page to track them here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-surface-500 dark:text-surface-400">
          {items.length} item{items.length !== 1 ? 's' : ''} saved
        </p>
        <button
          onClick={handleClearAll}
          className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-600 font-medium transition-colors"
        >
          <HiTrash className="w-3.5 h-3.5" />
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <WatchlistItem key={item.id} item={item} onRemove={handleRemove} />
        ))}
      </div>
    </div>
  );
};

export default WatchlistPanel;
