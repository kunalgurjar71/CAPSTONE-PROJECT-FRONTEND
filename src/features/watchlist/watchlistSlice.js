// Watchlist Slice - CRUD operations for saved crops/markets
import { createSlice } from '@reduxjs/toolkit';
import { getFromStorage, setToStorage, generateId } from '../../utils/helpers';

const storedWatchlist = getFromStorage('mandilens_watchlist', []);

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: {
    items: storedWatchlist,
    loading: false,
  },
  reducers: {
    addToWatchlist: (state, action) => {
      const newItem = {
        id: generateId(),
        ...action.payload,
        addedAt: new Date().toISOString(),
        notes: action.payload.notes || '',
      };
      state.items.push(newItem);
      setToStorage('mandilens_watchlist', state.items);
    },
    removeFromWatchlist: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      setToStorage('mandilens_watchlist', state.items);
    },
    updateWatchlistItem: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.items.findIndex((item) => item.id === id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...updates, updatedAt: new Date().toISOString() };
        setToStorage('mandilens_watchlist', state.items);
      }
    },
    clearWatchlist: (state) => {
      state.items = [];
      setToStorage('mandilens_watchlist', []);
    },
    reorderWatchlist: (state, action) => {
      const { fromIndex, toIndex } = action.payload;
      const item = state.items.splice(fromIndex, 1)[0];
      state.items.splice(toIndex, 0, item);
      setToStorage('mandilens_watchlist', state.items);
    },
  },
});

export const {
  addToWatchlist,
  removeFromWatchlist,
  updateWatchlistItem,
  clearWatchlist,
  reorderWatchlist,
} = watchlistSlice.actions;

export default watchlistSlice.reducer;
