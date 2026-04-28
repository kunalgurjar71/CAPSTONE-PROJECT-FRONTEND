import React, { useState } from 'react';
import WatchlistPanel from '../components/watchlist/WatchlistPanel';
import AddToWatchlistModal from '../components/watchlist/AddToWatchlistModal';
import { HiStar, HiPlus } from 'react-icons/hi2';

const WatchlistPage = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="page-container space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title flex items-center gap-2">
            <HiStar className="w-7 h-7 text-amber-500" />
            My Watchlist
          </h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            Track your favorite commodities and markets
          </p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary">
          <HiPlus className="w-4 h-4" />
          Add Item
        </button>
      </div>

      <WatchlistPanel />

      <AddToWatchlistModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  );
};

export default WatchlistPage;
