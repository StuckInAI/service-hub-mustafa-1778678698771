import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '@/lib/supabase';
import { DashboardStats } from '@/types';

type DashboardState = {
  stats: DashboardStats | null;
  loading: boolean;
  error: string | null;
};

const initialState: DashboardState = {
  stats: null,
  loading: false,
  error: null,
};

export const fetchDashboardStats = createAsyncThunk(
  'dashboard/fetchStats',
  async () => {
    // Mock data for now - in real app, this would call Supabase functions
    const mockStats: DashboardStats = {
      total_revenue: 125430.50,
      monthly_revenue: 28750.25,
      total_users: 2847,
      new_users_this_month: 342,
      total_products: 1256,
      active_subscriptions: 1893,
      pending_payouts: 8450.00,
      conversion_rate: 3.2,
    };
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return mockStats;
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch dashboard stats';
      });
  },
});

export default dashboardSlice.reducer;