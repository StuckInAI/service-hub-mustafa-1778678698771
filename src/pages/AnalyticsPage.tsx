import { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, DollarSign, Package } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';

const revenueData = [
  { month: 'Jan', revenue: 12500, users: 245 },
  { month: 'Feb', revenue: 18200, users: 312 },
  { month: 'Mar', revenue: 22100, users: 398 },
  { month: 'Apr', revenue: 19800, users: 367 },
  { month: 'May', revenue: 26300, users: 445 },
  { month: 'Jun', revenue: 31200, users: 523 },
];

const categoryData = [
  { name: 'Graphics & Design', value: 35, color: '#3B82F6' },
  { name: 'Web Development', value: 25, color: '#10B981' },
  { name: 'Programming', value: 20, color: '#F59E0B' },
  { name: 'Education', value: 15, color: '#EF4444' },
  { name: 'Other', value: 5, color: '#8B5CF6' },
];

export default function AnalyticsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">Monitor your marketplace performance and trends</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Revenue"
          value="$125,430"
          change={{ value: 12.5, type: 'positive' }}
          icon={DollarSign}
          color="green"
        />
        <StatCard
          title="Active Users"
          value="2,847"
          change={{ value: 8.2, type: 'positive' }}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Products Sold"
          value="1,256"
          change={{ value: 15.3, type: 'positive' }}
          icon={Package}
          color="purple"
        />
        <StatCard
          title="Conversion Rate"
          value="3.2%"
          change={{ value: 2.1, type: 'negative' }}
          icon={TrendingUp}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Revenue Trend */}
        <Card>
          <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* User Growth */}
        <Card>
          <h3 className="text-lg font-semibold mb-4">User Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [value, 'New Users']} />
              <Legend />
              <Bar 
                dataKey="users" 
                fill="#10B981"
                name="New Users"
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <Card>
          <h3 className="text-lg font-semibold mb-4">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Products */}
        <Card>
          <h3 className="text-lg font-semibold mb-4">Top Performing Products</h3>
          <div className="space-y-4">
            {[
              { name: 'Professional Photo Editor Pro', sales: 234, revenue: '$11,466' },
              { name: 'Modern Website Templates Pack', sales: 189, revenue: '$5,661' },
              { name: 'Complete JavaScript Course', sales: 156, revenue: '$12,484' },
              { name: 'UI/UX Design System', sales: 143, revenue: '$7,150' },
            ].map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-500">{product.sales} sales</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{product.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}