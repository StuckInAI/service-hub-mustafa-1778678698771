import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  CreditCard, 
  BarChart3, 
  Settings, 
  LogOut 
} from 'lucide-react';
import { signOut } from '@/lib/slices/authSlice';
import { AppDispatch } from '@/lib/store';
import styles from './Sidebar.module.css';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Users', href: '/users', icon: Users },
  { name: 'Subscriptions', href: '/subscriptions', icon: CreditCard },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await dispatch(signOut());
    navigate('/login');
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <h2 className={styles.title}>Digital Marketplace</h2>
      </div>
      
      <nav className={styles.nav}>
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) => 
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
              end={item.href === '/'}
            >
              <Icon className={styles.icon} size={20} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
      
      <div className={styles.footer}>
        <button
          onClick={handleSignOut}
          className={styles.signOutButton}
        >
          <LogOut className={styles.icon} size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
}