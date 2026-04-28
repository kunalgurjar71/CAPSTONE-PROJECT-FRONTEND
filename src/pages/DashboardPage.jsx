import React, { useEffect, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPrices, fetchBulkPrices } from '../features/market/marketSlice';
import { checkAlerts } from '../features/alerts/alertsSlice';
import StatsGrid from '../components/dashboard/StatsGrid';
import TrendChart from '../components/dashboard/TrendChart';
import TopCommoditiesWidget from '../components/dashboard/TopCommoditiesWidget';
import MarketHeatmap from '../components/dashboard/MarketHeatmap';
import PriceOverviewCard from '../components/dashboard/PriceOverviewCard';
import LoadingSpinner, { ShimmerCard } from '../components/common/LoadingSpinner';
import { ErrorFallback } from '../components/common/ErrorFallback';
import { getRelativeTime } from '../utils/helpers';
import { HiArrowPath, HiSparkles } from 'react-icons/hi2';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { bulkData, bulkLoading, bulkError, bulkLastFetched, records } = useSelector(
    (state) => state.market
  );

  useEffect(() => {
    dispatch(fetchBulkPrices(500));
    dispatch(fetchPrices({ limit: 20 }));
  }, [dispatch]);

  // Check alerts when data loads
  useEffect(() => {
    if (bulkData.length > 0) {
      dispatch(checkAlerts(bulkData));
    }
  }, [bulkData, dispatch]);

  const statsData = useMemo(() => {
    if (!bulkData.length) return { totalMarkets: 0, totalCommodities: 0, avgPrice: 0, totalStates: 0 };

    const markets = new Set(bulkData.map((r) => r.market));
    const commodities = new Set(bulkData.map((r) => r.commodity));
    const states = new Set(bulkData.map((r) => r.state));
    const prices = bulkData.map((r) => r.modal_price).filter((p) => p > 0);
    const avgPrice = prices.length > 0 ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;

    return {
      totalMarkets: markets.size,
      totalCommodities: commodities.size,
      avgPrice,
      totalStates: states.size,
    };
  }, [bulkData]);

  const topCards = useMemo(() => {
    return bulkData.slice(0, 6);
  }, [bulkData]);

  const handleRefresh = useCallback(() => {
    dispatch(fetchBulkPrices(500));
  }, [dispatch]);

  if (bulkError) {
    return (
      <div className="page-container">
        <ErrorFallback error={{ message: bulkError }} resetError={handleRefresh} />
      </div>
    );
  }

  return (
    <div className="page-container space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title flex items-center gap-2">
            <HiSparkles className="w-7 h-7 text-amber-500" />
            Dashboard
          </h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            Real-time mandi price intelligence across India
          </p>
        </div>
        <div className="flex items-center gap-3">
          {bulkLastFetched && (
            <span className="text-xs text-surface-400">
              Updated {getRelativeTime(bulkLastFetched)}
            </span>
          )}
          <button
            onClick={handleRefresh}
            disabled={bulkLoading}
            className="btn-secondary text-xs"
          >
            <HiArrowPath className={`w-4 h-4 ${bulkLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {bulkLoading && !bulkData.length ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => <ShimmerCard key={i} />)}
          </div>
          <LoadingSpinner text="Loading market intelligence..." />
        </div>
      ) : (
        <>
          {/* Stats */}
          <StatsGrid data={statsData} />

          {/* Charts Row */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <TrendChart data={bulkData} />
            <TopCommoditiesWidget data={bulkData} />
          </div>

          {/* Price Cards */}
          <div>
            <h3 className="section-title mb-4">Latest Prices</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topCards.map((record, idx) => (
                <PriceOverviewCard
                  key={`${record.commodity}-${record.market}-${idx}`}
                  commodity={record.commodity}
                  minPrice={record.min_price}
                  maxPrice={record.max_price}
                  modalPrice={record.modal_price}
                  market={record.market}
                  state={record.state}
                />
              ))}
            </div>
          </div>

          {/* Market Heatmap */}
          <MarketHeatmap data={bulkData} />
        </>
      )}
    </div>
  );
};

export default DashboardPage;
