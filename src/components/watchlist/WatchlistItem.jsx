import React, { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { updateWatchlistItem } from '../../features/watchlist/watchlistSlice';
import { formatPrice, getRelativeTime } from '../../utils/helpers';
import { HiTrash, HiPencilSquare, HiCheck, HiXMark } from 'react-icons/hi2';

const WatchlistItem = React.memo(({ item, onRemove }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [notes, setNotes] = useState(item.notes || '');

  const handleSaveNotes = useCallback(() => {
    dispatch(updateWatchlistItem({ id: item.id, notes }));
    setIsEditing(false);
  }, [dispatch, item.id, notes]);

  const handleCancel = useCallback(() => {
    setNotes(item.notes || '');
    setIsEditing(false);
  }, [item.notes]);

  return (
    <div className="glass-card-hover p-5 group">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-sm font-semibold text-surface-800 dark:text-surface-200">
            {item.commodity}
          </h4>
          <p className="text-[11px] text-surface-400 mt-0.5">
            {item.market}, {item.state}
          </p>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-1.5 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 text-surface-400 hover:text-primary-500 transition-all"
            title="Edit notes"
          >
            <HiPencilSquare className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onRemove(item.id)}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-surface-400 hover:text-red-500 transition-all"
            title="Remove"
          >
            <HiTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <p className="text-xl font-bold text-surface-900 dark:text-white mb-1">
        {formatPrice(item.lastPrice)}
      </p>
      <p className="text-[10px] text-surface-400">
        Last price · Added {getRelativeTime(item.addedAt)}
      </p>

      {/* Notes section */}
      {isEditing ? (
        <div className="mt-3 space-y-2">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes..."
            className="input-field text-xs h-16 resize-none"
            autoFocus
          />
          <div className="flex gap-2">
            <button onClick={handleSaveNotes} className="btn-primary text-xs py-1.5 px-3">
              <HiCheck className="w-3.5 h-3.5" />
              Save
            </button>
            <button onClick={handleCancel} className="btn-secondary text-xs py-1.5 px-3">
              <HiXMark className="w-3.5 h-3.5" />
              Cancel
            </button>
          </div>
        </div>
      ) : item.notes ? (
        <div className="mt-3 p-2 rounded-lg bg-surface-50 dark:bg-surface-800/50">
          <p className="text-[11px] text-surface-500 dark:text-surface-400 italic">
            {item.notes}
          </p>
        </div>
      ) : null}
    </div>
  );
});

WatchlistItem.displayName = 'WatchlistItem';
export default WatchlistItem;
