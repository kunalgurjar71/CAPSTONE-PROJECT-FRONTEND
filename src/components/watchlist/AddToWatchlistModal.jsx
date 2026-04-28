import React, { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { addToWatchlist } from '../../features/watchlist/watchlistSlice';
import { POPULAR_COMMODITIES, INDIAN_STATES } from '../../utils/constants';
import { HiXMark, HiPlus } from 'react-icons/hi2';

const AddToWatchlistModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    commodity: '',
    market: '',
    state: '',
    notes: '',
  });

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!formData.commodity) return;

    dispatch(addToWatchlist({
      ...formData,
      lastPrice: 0,
    }));

    setFormData({ commodity: '', market: '', state: '', notes: '' });
    onClose();
  }, [dispatch, formData, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="glass-card p-6 w-full max-w-md relative z-10 animate-slide-up !bg-white dark:!bg-surface-800">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
            Add to Watchlist
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">
              Commodity *
            </label>
            <select
              value={formData.commodity}
              onChange={(e) => setFormData({ ...formData, commodity: e.target.value })}
              className="select-field"
              required
            >
              <option value="">Select commodity</option>
              {POPULAR_COMMODITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">
              State
            </label>
            <select
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              className="select-field"
            >
              <option value="">Any State</option>
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">
              Market Name
            </label>
            <input
              type="text"
              value={formData.market}
              onChange={(e) => setFormData({ ...formData, market: e.target.value })}
              placeholder="e.g., Kharar APMC"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any notes about this watchlist item..."
              className="input-field h-20 resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary flex-1">
              <HiPlus className="w-4 h-4" />
              Add to Watchlist
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddToWatchlistModal;
