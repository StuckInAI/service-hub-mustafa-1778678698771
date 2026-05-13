import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/lib/slices/authSlice';
import dashboardReducer from '@/lib/slices/dashboardSlice';
import productsReducer from '@/lib/slices/productsSlice';
import subscriptionsReducer from '@/lib/slices/subscriptionsSlice';
import usersReducer from '@/lib/slices/usersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    products: productsReducer,
    subscriptions: subscriptionsReducer,
    users: usersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;