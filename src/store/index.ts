import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import foundationsReducer from './foundationsSlice';
import soilsReducer from './soilsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    soils: soilsReducer,
    foundations: foundationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

