import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  DollarSign, 
  Users, 
  Package, 
  CreditCard, 
  TrendingUp,
  TrendingDown,
  Activity,
  ShoppingCart
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { fetchDashboardStats } from '@/lib/slices/dashboardSlice';
import { AppDispatch, RootState } from '@/lib/store';
import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import styles from './DashboardPage.module.css';

const revenueData = [
  { month: 'Jan', revenue: 12000 },
  { month: 'Feb', revenue: 19000 },
  { month: 'Mar', revenue: 15000 },
  { month: 'Apr', revenue: 22000 },
  { month: 'May', revenue: 28000 },
  { month: 'Jun', revenue: 25000 },
];

const categoryData = [
  { category: 'Software', sales: 45 },
  { category: 'Templates', sales: 32 },
  { category: 'Educational', sales: 28 },
  { category: 'Creative', sales: 15 },
];

const topProducts = [
  { id: '1', name: 'Photo Editor Pro', downloads: 1543, revenue: '$77,150' },
  { id: '2', name: 'JavaScript Course', downloads: 2134, revenue: '$170,720' },
  { id: '3', name: 'Website Templates', downloads: 892, revenue: '$26,740' },
  { id: '4', name: 'Design Assets Pack', downloads: 756, revenue: '$37,800' },
  { id: '5', name: 'Mobile App UI Kit', downloads: 634, revenue: '$31,700' },
];

export default function DashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { stats, loading } = useSelector((state: RootState) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  if (loading || !stats) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>Welcome back! Here's what's happening with your marketplace.</p>
      </div>
      
      <div className={styles.statsGrid}>
        <StatCard
          title="Total Revenue"
          value={`$${stats.total_revenue.toLocaleString()}`}
          change={{ value: 12.5, type: 'positive' }}
          icon={DollarSign}
          color="green"
        />
        <StatCard
          title="Monthly Revenue"
          value={`$${stats.monthly_revenue.toLocaleString()}`}
          change={{ value: 8.2, type: 'positive' }}
          icon={TrendingUp}
          color="blue"
        />
        <StatCard
          title="Total Users"
          value={stats.total_users.toLocaleString()}
          change={{ value: 15.3, type: 'positive' }}
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Active Subscriptions"
          value={stats.active_subscriptions.toLocaleString()}
          change={{ value: 6.8, type: 'positive' }}
          icon={CreditCard}
          color="orange"
        />
      </div>
      
      <div className={styles.chartsGrid}>
        <Card className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>Revenue Overview</h3>
            <p className={styles.chartSubtitle}>Monthly revenue for the past 6 months</p>
          </div>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  fill="#dbeafe" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        
        <Card className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>Sales by Category</h3>
            <p className={styles.chartSubtitle}>Product category performance</p>
          </div>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="category" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      
      <div className={styles.tableSection}>
        <Card>
          <div className={styles.tableHeader}>
            <h3 className={styles.tableTitle}>Top Performing Products</h3>
            <p className={styles.tableSubtitle}>Best sellers this month</p>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Downloads</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className={styles.productInfo}>
                      <div className={styles.productImage}>
                        <Package size={16} />
                      </div>
                      <div>
                        <p className={styles.productName}>{product.name}</p>
                        <p className={styles.productId}>ID: {product.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={styles.downloads}>
                      <ShoppingCart size={14} />
                      {product.downloads.toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={styles.revenue}>{product.revenue}</span>
                  </TableCell>
                  <TableCell>
                    <span className={styles.statusActive}>Active</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}