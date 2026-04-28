import React, { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { createAlert } from '../../features/alerts/alertsSlice';
import { POPULAR_COMMODITIES } from '../../utils/constants';
import { HiBell, HiPlus } from 'react-icons/hi2';

const PriceAlertForm = ({ onSubmit }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    commodity: '',
    targetPrice: '',
    direction: 'above',
    state: '',
    market: '',
  });

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!formData.commodity || !formData.targetPrice) return;

    dispatch(createAlert(formData));
    setFormData({ commodity: '', targetPrice: '', direction: 'above', state: '', market: '' });
    onSubmit?.();
  }, [dispatch, formData, onSubmit]);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-900/20">
          <HiBell className="w-5 h-5 text-amber-500" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-surface-800 dark:text-surface-200">
            Create Price Alert
          </h3>
          <p className="text-[11px] text-surface-400">Get notified when prices cross your threshold</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              Target Price (₹/quintal) *
            </label>
            <input
              type="number"
              value={formData.targetPrice}
              onChange={(e) => setFormData({ ...formData, targetPrice: e.target.value })}
              placeholder="e.g., 2500"
              className="input-field"
              min="0"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-surface-500 dark:text-surface-400 mb-1.5">
            Alert when price goes
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, direction: 'above' })}
              className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                formData.direction === 'above'
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
              }`}
            >
              ↑ Above Target
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, direction: 'below' })}
              className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                formData.direction === 'below'
                  ? 'bg-red-500 text-white shadow-lg shadow-red-500/25'
                  : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
              }`}
            >
              ↓ Below Target
            </button>
          </div>
        </div>

        <button type="submit" className="btn-primary w-full">
          <HiPlus className="w-4 h-4" />
          Create Alert
        </button>
      </form>
    </div>
  );
};

export default PriceAlertForm;
