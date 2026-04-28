import React from 'react';
import { HiBuildingStorefront, HiShoppingCart, HiArrowTrendingUp, HiMapPin } from 'react-icons/hi2';

const StatsGrid = React.memo(({ data }) => {
  const stats = [
    {
      label: 'Total Markets',
      value: data.totalMarkets || 0,
      icon: HiBuildingStorefront,
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50 dark:bg-primary-900/20',
      textColor: 'text-primary-600 dark:text-primary-400',
    },
    {
      label: 'Commodities Tracked',
      value: data.totalCommodities || 0,
      icon: HiShoppingCart,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      textColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Avg Modal Price',
      value: `₹${(data.avgPrice || 0).toLocaleString('en-IN')}`,
      icon: HiArrowTrendingUp,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50 dark:bg-amber-900/20',
      textColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      label: 'States Reporting',
      value: data.totalStates || 0,
      icon: HiMapPin,
      color: 'from-rose-500 to-rose-600',
      bgColor: 'bg-rose-50 dark:bg-rose-900/20',
      textColor: 'text-rose-600 dark:text-rose-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="glass-card-hover p-5 animate-slide-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="text-2xl font-bold text-surface-900 dark:text-white mt-1">
                {stat.value}
              </p>
            </div>
            <div className={`p-2.5 rounded-xl ${stat.bgColor}`}>
              <stat.icon className={`w-5 h-5 ${stat.textColor}`} />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-medium">
              LIVE
            </span>
            <span className="text-[11px] text-surface-400">Today&apos;s data</span>
          </div>
        </div>
      ))}
    </div>
  );
});

StatsGrid.displayName = 'StatsGrid';
export default StatsGrid;
