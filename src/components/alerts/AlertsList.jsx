import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteAlert, toggleAlert, dismissTriggered, clearAllAlerts } from '../../features/alerts/alertsSlice';
import { formatPrice, getRelativeTime } from '../../utils/helpers';
import { HiBell, HiBellAlert, HiTrash, HiPause, HiPlay, HiCheck } from 'react-icons/hi2';

const AlertsList = () => {
  const dispatch = useDispatch();
  const { alerts, triggered } = useSelector((state) => state.alerts);

  return (
    <div className="space-y-6">
      {/* Triggered Alerts */}
      {triggered.length > 0 && (
        <div className="glass-card p-5 border-l-4 border-amber-400">
          <div className="flex items-center gap-2 mb-3">
            <HiBellAlert className="w-5 h-5 text-amber-500 animate-pulse" />
            <h4 className="text-sm font-semibold text-surface-800 dark:text-surface-200">
              Triggered Alerts ({triggered.length})
            </h4>
          </div>
          <div className="space-y-2">
            {triggered.map((t) => (
              <div
                key={`${t.alertId}-${t.market}`}
                className="flex items-center justify-between p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 animate-fade-in"
              >
                <div>
                  <p className="text-sm font-medium text-surface-800 dark:text-surface-200">
                    {t.commodity} is {t.direction === 'above' ? 'above' : 'below'} {formatPrice(t.targetPrice)}
                  </p>
                  <p className="text-xs text-surface-400 mt-0.5">
                    Current: {formatPrice(t.actualPrice)} at {t.market}, {t.state}
                  </p>
                </div>
                <button
                  onClick={() => dispatch(dismissTriggered(t.alertId))}
                  className="p-1.5 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/30 text-amber-600 transition-colors"
                >
                  <HiCheck className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Alerts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="section-title flex items-center gap-2">
            <HiBell className="w-4 h-4 text-primary-500" />
            Your Alerts ({alerts.length})
          </h4>
          {alerts.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Delete all alerts?')) dispatch(clearAllAlerts());
              }}
              className="text-xs text-red-500 hover:text-red-600 font-medium"
            >
              Clear All
            </button>
          )}
        </div>

        {alerts.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <p className="text-4xl mb-3">🔔</p>
            <p className="text-surface-500 dark:text-surface-400 text-sm">
              No alerts configured. Create one above to get started.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`glass-card p-4 flex items-center justify-between transition-opacity ${
                  !alert.isActive ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      alert.direction === 'above'
                        ? 'bg-emerald-50 dark:bg-emerald-900/20'
                        : 'bg-red-50 dark:bg-red-900/20'
                    }`}
                  >
                    <span className="text-lg">
                      {alert.direction === 'above' ? '📈' : '📉'}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-800 dark:text-surface-200">
                      {alert.commodity}
                    </p>
                    <p className="text-xs text-surface-400">
                      {alert.direction === 'above' ? 'Above' : 'Below'} {formatPrice(alert.targetPrice)}
                      {alert.state && ` · ${alert.state}`}
                    </p>
                    <p className="text-[10px] text-surface-400 mt-0.5">
                      Created {getRelativeTime(alert.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => dispatch(toggleAlert(alert.id))}
                    className={`p-1.5 rounded-lg transition-all ${
                      alert.isActive
                        ? 'hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-500'
                        : 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-500'
                    }`}
                    title={alert.isActive ? 'Pause' : 'Resume'}
                  >
                    {alert.isActive ? (
                      <HiPause className="w-4 h-4" />
                    ) : (
                      <HiPlay className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => dispatch(deleteAlert(alert.id))}
                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-surface-400 hover:text-red-500 transition-all"
                    title="Delete"
                  >
                    <HiTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsList;
