import { createSlice } from '@reduxjs/toolkit';
import type { ManualUserProfile } from '../shared/api/manual';

type AuthState = {
  user: ManualUserProfile | null;
  isAuthenticated: boolean;
  loading: boolean;
  profileLoading: boolean;
  error: string | null;
};

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  profileLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authLoadingStarted(state) {
      state.loading = true;
      state.error = null;
    },
    authLoadingFinished(state) {
      state.loading = false;
    },
    profileLoadingStarted(state) {
      state.profileLoading = true;
      state.error = null;
    },
    profileLoadingFinished(state) {
      state.profileLoading = false;
    },
    authFailed(state, action: { payload: string }) {
      state.loading = false;
      state.profileLoading = false;
      state.error = action.payload;
    },
    setAuthenticatedUser(state, action: { payload: ManualUserProfile }) {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
      state.profileLoading = false;
      state.error = null;
    },
    logoutSuccess(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.profileLoading = false;
      state.error = null;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const {
  authLoadingStarted,
  authLoadingFinished,
  profileLoadingStarted,
  profileLoadingFinished,
  authFailed,
  setAuthenticatedUser,
  logoutSuccess,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;

