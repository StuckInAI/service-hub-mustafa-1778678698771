import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '@/lib/supabase';
import { Subscription } from '@/types';

type SubscriptionsState = {
  items: Subscription[];
  loading: boolean;
  error: string | null;
  total: number;
};

const initialState: SubscriptionsState = {
  items: [],
  loading: false,
  error: null,
  total: 0,
};

export const fetchSubscriptions = createAsyncThunk(
  'subscriptions/fetchSubscriptions',
  async ({ page = 1, limit = 20 }: { page?: number; limit?: number }) => {
    // Mock data for now
    const mockSubscriptions: Subscription[] = [
      {
        id: 'sub_1',
        user_id: 'user_1',
        user_name: 'John Doe',
        user_email: 'john@example.com',
        plan_name: 'Pro Monthly',
        status: 'active',
        current_period_start: '2024-01-01T00:00:00Z',
        current_period_end: '2024-02-01T00:00:00Z',
        cancel_at_period_end: false,
        amount: 29.99,
        currency: 'USD',
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: 'sub_2',
        user_id: 'user_2',
        user_name: 'Jane Smith',
        user_email: 'jane@example.com',
        plan_name: 'Premium Annual',
        status: 'active',
        current_period_start: '2024-01-15T00:00:00Z',
        current_period_end: '2025-01-15T00:00:00Z',
        cancel_at_period_end: false,
        amount: 299.99,
        currency: 'USD',
        created_at: '2024-01-15T00:00:00Z',
      },
      {
        id: 'sub_3',
        user_id: 'user_3',
        user_name: 'Bob Johnson',
        user_email: 'bob@example.com',
        plan_name: 'Basic Monthly',
        status: 'past_due',
        current_period_start: '2024-01-10T00:00:00Z',
        current_period_end: '2024-02-10T00:00:00Z',
        cancel_at_period_end: true,
        amount: 9.99,
        currency: 'USD',
        created_at: '2024-01-10T00:00:00Z',
      },
    ];
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      items: mockSubscriptions,
      total: mockSubscriptions.length,
    };
  }
);

const subscriptionsSlice = createSlice({
  name: 'subscriptions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubscriptions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubscriptions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchSubscriptions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch subscriptions';
      });
  },
});

export default subscriptionsSlice.reducer;