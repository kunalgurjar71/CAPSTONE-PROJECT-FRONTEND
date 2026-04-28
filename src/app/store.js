// Redux Store Configuration
import { configureStore } from '@reduxjs/toolkit';
import marketReducer from '../features/market/marketSlice';
import authReducer from '../features/auth/authSlice';
import watchlistReducer from '../features/watchlist/watchlistSlice';
import alertsReducer from '../features/alerts/alertsSlice';
import themeReducer from '../features/theme/themeSlice';

const store = configureStore({
  reducer: {
    market: marketReducer,
    auth: authReducer,
    watchlist: watchlistReducer,
    alerts: alertsReducer,
    theme: themeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  devTools: import.meta.env.DEV,
});

export default store;
