import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '@/lib/supabase';
import { User } from '@/types';

type UsersState = {
  items: User[];
  loading: boolean;
  error: string | null;
  total: number;
};

const initialState: UsersState = {
  items: [],
  loading: false,
  error: null,
  total: 0,
};

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async ({ page = 1, limit = 20, role = '' }: { page?: number; limit?: number; role?: string }) => {
    // Mock data for now
    const mockUsers: User[] = [
      {
        id: '1',
        email: 'admin@example.com',
        name: 'Admin User',
        role: 'admin',
        avatar: 'https://via.placeholder.com/40',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '2',
        email: 'john@example.com',
        name: 'John Doe',
        role: 'buyer',
        avatar: 'https://via.placeholder.com/40',
        created_at: '2024-01-05T00:00:00Z',
        updated_at: '2024-01-05T00:00:00Z',
      },
      {
        id: '3',
        email: 'jane@example.com',
        name: 'Jane Smith',
        role: 'seller_individual',
        avatar: 'https://via.placeholder.com/40',
        created_at: '2024-01-10T00:00:00Z',
        updated_at: '2024-01-10T00:00:00Z',
      },
      {
        id: '4',
        email: 'creative@studio.com',
        name: 'Creative Studio Inc',
        role: 'seller_business',
        created_at: '2024-01-15T00:00:00Z',
        updated_at: '2024-01-15T00:00:00Z',
      },
    ];
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const filteredUsers = role 
      ? mockUsers.filter(u => u.role === role)
      : mockUsers;
    
    return {
      items: filteredUsers,
      total: filteredUsers.length,
    };
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch users';
      });
  },
});

export default usersSlice.reducer;