import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, Filter, CreditCard, Calendar, DollarSign } from 'lucide-react';
import { fetchSubscriptions } from '@/lib/slices/subscriptionsSlice';
import { AppDispatch, RootState } from '@/lib/store';
import Card from '@/components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import styles from './SubscriptionsPage.module.css';

export default function SubscriptionsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, total } = useSelector((state: RootState) => state.subscriptions);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    dispatch(fetchSubscriptions({}));
  }, [dispatch]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const formatPrice = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase()
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return styles.statusActive;
      case 'past_due':
        return styles.statusPastDue;
      case 'canceled':
        return styles.statusCanceled;
      case 'trialing':
        return styles.statusTrialing;
      default:
        return styles.statusDefault;
    }
  };

  const filteredItems = items.filter(subscription => {
    const matchesSearch = searchTerm === '' || 
      subscription.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subscription.user_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subscription.plan_name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === '' || subscription.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className={styles.subscriptions}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Subscriptions</h1>
          <p className={styles.subtitle}>Manage user subscriptions and billing</p>
        </div>
      </div>
      
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <CreditCard size={20} />
          </div>
          <div className={styles.statContent}>
            <p className={styles.statLabel}>Active Subscriptions</p>
            <p className={styles.statValue}>{items.filter(s => s.status === 'active').length}</p>
          </div>
        </div>
        
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <DollarSign size={20} />
          </div>
          <div className={styles.statContent}>
            <p className={styles.statLabel}>Monthly Recurring Revenue</p>
            <p className={styles.statValue}>$12,450</p>
          </div>
        </div>
        
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Calendar size={20} />
          </div>
          <div className={styles.statContent}>
            <p className={styles.statLabel}>Expiring Soon</p>
            <p className={styles.statValue}>23</p>
          </div>
        </div>
      </div>
      
      <div className={styles.filters}>
        <div className={styles.searchWrapper}>
          <Search className={styles.searchIcon} size={20} />
          <input
            type="text"
            placeholder="Search subscriptions..."
            value={searchTerm}
            onChange={handleSearch}
            className={styles.searchInput}
          />
        </div>
        
        <div className={styles.statusFilter}>
          <Filter size={16} />
          <select 
            value={statusFilter}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setStatusFilter(e.target.value)}
            className={styles.select}
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="past_due">Past Due</option>
            <option value="canceled">Canceled</option>
            <option value="trialing">Trialing</option>
          </select>
        </div>
      </div>
      
      <Card>
        <div className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>All Subscriptions ({filteredItems.length})</h3>
        </div>
        
        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Loading subscriptions...</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Current Period</TableHead>
                <TableHead>Next Billing</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((subscription) => (
                <TableRow key={subscription.id}>
                  <TableCell>
                    <div className={styles.customerInfo}>
                      <div className={styles.customerAvatar}>
                        {subscription.user_name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className={styles.customerName}>{subscription.user_name}</p>
                        <p className={styles.customerEmail}>{subscription.user_email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={styles.planName}>{subscription.plan_name}</span>
                  </TableCell>
                  <TableCell>
                    <span className={styles.amount}>
                      {formatPrice(subscription.amount, subscription.currency)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`${styles.status} ${getStatusColor(subscription.status)}`}>
                      {subscription.status.replace('_', ' ')}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className={styles.period}>
                      <p className={styles.periodDate}>{formatDate(subscription.current_period_start)}</p>
                      <p className={styles.periodTo}>to {formatDate(subscription.current_period_end)}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={styles.nextBilling}>
                      {subscription.cancel_at_period_end 
                        ? 'Canceling' 
                        : formatDate(subscription.current_period_end)
                      }
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className={styles.actions}>
                      <button className={styles.actionButton}>View</button>
                      <button className={styles.actionButton}>Edit</button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
}