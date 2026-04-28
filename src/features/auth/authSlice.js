// Auth Slice - Mock authentication with farmer/admin roles
import { createSlice } from '@reduxjs/toolkit';
import { MOCK_USERS } from '../../utils/constants';
import { getFromStorage, setToStorage, removeFromStorage } from '../../utils/helpers';

const storedUser = getFromStorage('mandilens_user');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: storedUser,
    isAuthenticated: !!storedUser,
    loading: false,
    error: null,
  },
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      setToStorage('mandilens_user', action.payload);
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      removeFromStorage('mandilens_user');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

// Thunk for login
export const loginUser = (username, password) => (dispatch) => {
  dispatch(loginStart());

  // Simulate API delay
  setTimeout(() => {
    const user = MOCK_USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      const { password: _, ...safeUser } = user;
      dispatch(loginSuccess(safeUser));
    } else {
      dispatch(loginFailure('Invalid username or password'));
    }
  }, 800);
};

export const { loginStart, loginSuccess, loginFailure, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
