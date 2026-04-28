// Alerts Slice - Price change alert management
import { createSlice } from '@reduxjs/toolkit';
import { getFromStorage, setToStorage, generateId } from '../../utils/helpers';

const storedAlerts = getFromStorage('mandilens_alerts', []);

const alertsSlice = createSlice({
  name: 'alerts',
  initialState: {
    alerts: storedAlerts,
    triggered: [],
    loading: false,
  },
  reducers: {
    createAlert: (state, action) => {
      const alert = {
        id: generateId(),
        commodity: action.payload.commodity,
        targetPrice: Number(action.payload.targetPrice),
        direction: action.payload.direction || 'above', // 'above' | 'below'
        state: action.payload.state || '',
        market: action.payload.market || '',
        isActive: true,
        createdAt: new Date().toISOString(),
        triggeredAt: null,
      };
      state.alerts.push(alert);
      setToStorage('mandilens_alerts', state.alerts);
    },
    deleteAlert: (state, action) => {
      state.alerts = state.alerts.filter((a) => a.id !== action.payload);
      setToStorage('mandilens_alerts', state.alerts);
    },
    toggleAlert: (state, action) => {
      const alert = state.alerts.find((a) => a.id === action.payload);
      if (alert) {
        alert.isActive = !alert.isActive;
        setToStorage('mandilens_alerts', state.alerts);
      }
    },
    checkAlerts: (state, action) => {
      const currentPrices = action.payload; // array of { commodity, modal_price, market, state }
      const newTriggered = [];

      state.alerts.forEach((alert) => {
        if (!alert.isActive) return;

        const matchingPrices = currentPrices.filter((p) => {
          let match = p.commodity?.toLowerCase() === alert.commodity?.toLowerCase();
          if (alert.state) match = match && p.state?.toLowerCase() === alert.state?.toLowerCase();
          if (alert.market) match = match && p.market?.toLowerCase() === alert.market?.toLowerCase();
          return match;
        });

        matchingPrices.forEach((price) => {
          const modalPrice = Number(price.modal_price) || 0;
          const triggered =
            (alert.direction === 'above' && modalPrice >= alert.targetPrice) ||
            (alert.direction === 'below' && modalPrice <= alert.targetPrice);

          if (triggered) {
            newTriggered.push({
              alertId: alert.id,
              commodity: alert.commodity,
              targetPrice: alert.targetPrice,
              actualPrice: modalPrice,
              direction: alert.direction,
              market: price.market,
              state: price.state,
              triggeredAt: new Date().toISOString(),
            });
          }
        });
      });

      state.triggered = newTriggered;
    },
    dismissTriggered: (state, action) => {
      state.triggered = state.triggered.filter((t) => t.alertId !== action.payload);
    },
    clearAllAlerts: (state) => {
      state.alerts = [];
      state.triggered = [];
      setToStorage('mandilens_alerts', []);
    },
  },
});

export const {
  createAlert,
  deleteAlert,
  toggleAlert,
  checkAlerts,
  dismissTriggered,
  clearAllAlerts,
} = alertsSlice.actions;

export default alertsSlice.reducer;
