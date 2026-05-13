import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '@/lib/supabase';
import { Product } from '@/types';

type ProductsState = {
  items: Product[];
  loading: boolean;
  error: string | null;
  total: number;
};

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
  total: 0,
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ page = 1, limit = 20, search = '' }: { page?: number; limit?: number; search?: string }) => {
    // Mock data for now
    const mockProducts: Product[] = [
      {
        id: '1',
        title: 'Professional Photo Editor Pro',
        description: 'Advanced photo editing software with AI enhancement features',
        type: 'software',
        category: 'Graphics & Design',
        tags: ['photo editing', 'AI', 'professional'],
        price: 49.99,
        seller_id: 'seller1',
        seller_name: 'Creative Studio Inc',
        rating: 4.8,
        reviews_count: 234,
        downloads_count: 1543,
        image_url: 'https://via.placeholder.com/300x200',
        files: [],
        is_active: true,
        created_at: '2024-01-15T10:00:00Z',
        updated_at: '2024-01-15T10:00:00Z',
      },
      {
        id: '2',
        title: 'Modern Website Templates Pack',
        description: 'Collection of 50 responsive website templates',
        type: 'templates',
        category: 'Web Development',
        tags: ['templates', 'responsive', 'modern'],
        price: 29.99,
        seller_id: 'seller2',
        seller_name: 'WebDev Masters',
        rating: 4.6,
        reviews_count: 189,
        downloads_count: 892,
        image_url: 'https://via.placeholder.com/300x200',
        files: [],
        is_active: true,
        created_at: '2024-01-14T15:30:00Z',
        updated_at: '2024-01-14T15:30:00Z',
      },
      {
        id: '3',
        title: 'Complete JavaScript Course',
        description: 'Learn JavaScript from beginner to advanced with practical projects',
        type: 'educational',
        category: 'Programming',
        tags: ['javascript', 'course', 'programming'],
        price: 79.99,
        seller_id: 'seller3',
        seller_name: 'Code Academy Pro',
        rating: 4.9,
        reviews_count: 456,
        downloads_count: 2134,
        image_url: 'https://via.placeholder.com/300x200',
        files: [],
        is_active: true,
        created_at: '2024-01-13T09:15:00Z',
        updated_at: '2024-01-13T09:15:00Z',
      },
    ];
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const filteredProducts = search 
      ? mockProducts.filter(p => 
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
        )
      : mockProducts;
    
    return {
      items: filteredProducts,
      total: filteredProducts.length,
    };
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      });
  },
});

export default productsSlice.reducer;