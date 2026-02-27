import { configureStore } from '@reduxjs/toolkit';
import soilFiltersReducer, { persistSoilFilters } from './soilFiltersSlice';

export const store = configureStore({
  reducer: {
    soilFilters: soilFiltersReducer,
  },
  devTools: true,
});

store.subscribe(() => {
  persistSoilFilters(store.getState().soilFilters);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
