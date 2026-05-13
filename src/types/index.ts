export type UserRole = 'admin' | 'buyer' | 'seller_individual' | 'seller_business';

export type User = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  created_at: string;
  updated_at: string;
};

export type ProductType = 'software' | 'creative_content' | 'educational' | 'media' | 'templates' | 'other';

export type ProductVariant = {
  id: string;
  name: string;
  price: number;
  features: string[];
  download_limit?: number;
  license_duration?: number;
};

export type Product = {
  id: string;
  title: string;
  description: string;
  type: ProductType;
  category: string;
  tags: string[];
  price: number;
  variants?: ProductVariant[];
  seller_id: string;
  seller_name: string;
  rating: number;
  reviews_count: number;
  downloads_count: number;
  image_url?: string;
  files: ProductFile[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type ProductFile = {
  id: string;
  name: string;
  type: 'main' | 'preview' | 'documentation' | 'license';
  url: string;
  size: number;
  mime_type: string;
};

export type Subscription = {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  plan_name: string;
  status: 'active' | 'past_due' | 'canceled' | 'trialing';
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  amount: number;
  currency: string;
  created_at: string;
};

export type Review = {
  id: string;
  product_id: string;
  user_id: string;
  user_name: string;
  rating: number;
  comment?: string;
  created_at: string;
};

export type Message = {
  id: string;
  from_user_id: string;
  to_user_id: string;
  from_user_name: string;
  to_user_name: string;
  subject: string;
  content: string;
  is_read: boolean;
  created_at: string;
};

export type AnalyticsData = {
  revenue: {
    total: number;
    monthly: Array<{ month: string; amount: number }>;
  };
  users: {
    total: number;
    new_this_month: number;
    by_role: Record<UserRole, number>;
  };
  products: {
    total: number;
    by_type: Record<ProductType, number>;
    top_selling: Array<{ id: string; title: string; downloads: number }>;
  };
  subscriptions: {
    active: number;
    canceled: number;
    revenue_monthly: Array<{ month: string; amount: number }>;
  };
};

export type DashboardStats = {
  total_revenue: number;
  monthly_revenue: number;
  total_users: number;
  new_users_this_month: number;
  total_products: number;
  active_subscriptions: number;
  pending_payouts: number;
  conversion_rate: number;
};