import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SoilFilters } from '../types';

const FILTER_STORAGE_KEY = 'fundament.filters.v1';

export interface SoilFilterState {
  nameInput: string;
  resistanceMinInput: string;
  resistanceMaxInput: string;
  applied: SoilFilters;
}

const initialState: SoilFilterState = {
  nameInput: '',
  resistanceMinInput: '',
  resistanceMaxInput: '',
  applied: {},
};

const parseNumber = (value: string): number | undefined => {
  if (!value.trim()) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

const buildApplied = (state: SoilFilterState): SoilFilters => {
  const filters: SoilFilters = {};
  const name = state.nameInput.trim();

  if (name) {
    filters.name = name;
  }

  const min = parseNumber(state.resistanceMinInput);
  const max = parseNumber(state.resistanceMaxInput);

  if (min !== undefined) {
    filters.resistance_min = min;
  }

  if (max !== undefined) {
    filters.resistance_max = max;
  }

  return filters;
};

const parsePersisted = (raw: string | null): SoilFilterState | null => {
  if (!raw) {
    return null;
  }

  try {
    const data = JSON.parse(raw) as SoilFilterState;
    return {
      nameInput: data.nameInput ?? '',
      resistanceMinInput: data.resistanceMinInput ?? '',
      resistanceMaxInput: data.resistanceMaxInput ?? '',
      applied: data.applied ?? {},
    };
  } catch {
    return null;
  }
};

const hydratedState = typeof window === 'undefined'
  ? initialState
  : parsePersisted(window.localStorage.getItem(FILTER_STORAGE_KEY)) ?? initialState;

const soilFiltersSlice = createSlice({
  name: 'soilFilters',
  initialState: hydratedState,
  reducers: {
    setNameInput(state, action: PayloadAction<string>) {
      state.nameInput = action.payload;
    },
    setResistanceMinInput(state, action: PayloadAction<string>) {
      state.resistanceMinInput = action.payload;
    },
    setResistanceMaxInput(state, action: PayloadAction<string>) {
      state.resistanceMaxInput = action.payload;
    },
    applyFilters(state) {
      state.applied = buildApplied(state);
    },
    resetFilters(state) {
      state.nameInput = '';
      state.resistanceMinInput = '';
      state.resistanceMaxInput = '';
      state.applied = {};
    },
  },
});

export const {
  setNameInput,
  setResistanceMinInput,
  setResistanceMaxInput,
  applyFilters,
  resetFilters,
} = soilFiltersSlice.actions;

export const persistSoilFilters = (state: SoilFilterState): void => {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(state));
};

export default soilFiltersSlice.reducer;
