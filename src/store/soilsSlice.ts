import { createSlice } from '@reduxjs/toolkit';
import type { ManualSoil } from '../shared/api/manual';
import { logoutSuccess } from './authSlice';

export type SoilFilters = {
  name?: string;
  resistance?: number;
  resistanceMin?: number;
  resistanceMax?: number;
};

type SoilsState = {
  items: ManualSoil[];
  selected: ManualSoil | null;
  loading: boolean;
  selectedLoading: boolean;
  error: string | null;
  filters: SoilFilters;
};

const initialState: SoilsState = {
  items: [],
  selected: null,
  loading: false,
  selectedLoading: false,
  error: null,
  filters: {},
};

const soilsSlice = createSlice({
  name: 'soils',
  initialState,
  reducers: {
    setFilters(state, action: { payload: SoilFilters }) {
      state.filters = action.payload;
    },
    clearFilters(state) {
      state.filters = {};
    },
    clearSelectedSoil(state) {
      state.selected = null;
    },
    soilsLoadingStarted(state) {
      state.loading = true;
      state.error = null;
    },
    soilsLoadingFinished(state) {
      state.loading = false;
    },
    soilsLoaded(state, action: { payload: ManualSoil[] }) {
      state.loading = false;
      state.items = action.payload;
      state.error = null;
    },
    selectedSoilLoadingStarted(state) {
      state.selectedLoading = true;
      state.error = null;
    },
    selectedSoilLoaded(state, action: { payload: ManualSoil }) {
      state.selectedLoading = false;
      state.selected = action.payload;
      state.error = null;
    },
    soilsFailed(state, action: { payload: string }) {
      state.loading = false;
      state.selectedLoading = false;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logoutSuccess, (state) => {
      state.filters = {};
      state.selected = null;
      state.error = null;
    });
  },
});

export const {
  setFilters,
  clearFilters,
  clearSelectedSoil,
  soilsLoadingStarted,
  soilsLoadingFinished,
  soilsLoaded,
  selectedSoilLoadingStarted,
  selectedSoilLoaded,
  soilsFailed,
} = soilsSlice.actions;

export default soilsSlice.reducer;

