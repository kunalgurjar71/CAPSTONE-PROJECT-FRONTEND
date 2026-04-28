import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { CHART_COLORS } from '../../utils/constants';
import { groupBy } from '../../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="glass-card p-3 text-xs shadow-xl !bg-white/95 dark:!bg-surface-800/95">
      <p className="font-semibold text-surface-700 dark:text-surface-200 mb-2">{label}</p>
      {payload.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2 py-0.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
          <span className="text-surface-500 dark:text-surface-400">{item.name}:</span>
          <span className="font-semibold text-surface-900 dark:text-white">₹{item.value?.toLocaleString('en-IN')}</span>
        </div>
      ))}
    </div>
  );
};

const TrendChart = React.memo(({ data, title = 'Price Trends — Top Commodities' }) => {
  const chartData = useMemo(() => {
    if (!data?.length) return { series: [], commodities: [] };

    // Group by commodity and take top 5 with most records
    const grouped = groupBy(data, 'commodity');
    const topCommodities = Object.entries(grouped)
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 5)
      .map(([name]) => name);

    // Create chart data: for each commodity, show average modal price by market
    const marketData = {};
    data.forEach((record) => {
      if (!topCommodities.includes(record.commodity)) return;
      const market = record.market?.substring(0, 15) || 'Unknown';
      if (!marketData[market]) {
        marketData[market] = { market };
      }
      marketData[market][record.commodity] = record.modal_price;
    });

    const series = Object.values(marketData).slice(0, 12);

    return { series, commodities: topCommodities };
  }, [data]);

  if (!chartData.series.length) {
    return (
      <div className="glass-card p-6">
        <h3 className="section-title mb-4">{title}</h3>
        <div className="flex items-center justify-center h-64 text-surface-400">
          No data available for chart
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <h3 className="section-title mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={chartData.series} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <defs>
            {chartData.commodities.map((commodity, idx) => (
              <linearGradient key={commodity} id={`color${idx}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={CHART_COLORS[idx]} stopOpacity={0.3} />
                <stop offset="95%" stopColor={CHART_COLORS[idx]} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
          <XAxis
            dataKey="market"
            tick={{ fontSize: 10, fill: '#94a3b8' }}
            angle={-30}
            textAnchor="end"
            height={60}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickFormatter={(v) => `₹${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
          />
          {chartData.commodities.map((commodity, idx) => (
            <Area
              key={commodity}
              type="monotone"
              dataKey={commodity}
              stroke={CHART_COLORS[idx]}
              fill={`url(#color${idx})`}
              strokeWidth={2}
              dot={{ r: 3, fill: CHART_COLORS[idx] }}
              activeDot={{ r: 5, strokeWidth: 2, stroke: '#fff' }}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

TrendChart.displayName = 'TrendChart';
export default TrendChart;
