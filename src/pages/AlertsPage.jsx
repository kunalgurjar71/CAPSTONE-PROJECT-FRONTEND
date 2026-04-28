import React from 'react';
import PriceAlertForm from '../components/alerts/PriceAlertForm';
import AlertsList from '../components/alerts/AlertsList';
import { HiBell } from 'react-icons/hi2';

const AlertsPage = () => {
  return (
    <div className="page-container space-y-6 animate-fade-in">
      <div>
        <h1 className="page-title flex items-center gap-2">
          <HiBell className="w-7 h-7 text-red-500" />
          Price Alerts
        </h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Set up alerts when commodity prices cross your thresholds
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <PriceAlertForm />
        </div>
        <div className="lg:col-span-2">
          <AlertsList />
        </div>
      </div>
    </div>
  );
};

export default AlertsPage;
