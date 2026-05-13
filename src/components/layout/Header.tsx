import { useSelector } from 'react-redux';
import { Bell, Search } from 'lucide-react';
import { RootState } from '@/lib/store';
import styles from './Header.module.css';

export default function Header() {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <header className={styles.header}>
      <div className={styles.search}>
        <Search className={styles.searchIcon} size={20} />
        <input
          type="text"
          placeholder="Search..."
          className={styles.searchInput}
        />
      </div>
      
      <div className={styles.actions}>
        <button className={styles.notificationButton}>
          <Bell size={20} />
          <span className={styles.badge}>3</span>
        </button>
        
        <div className={styles.userMenu}>
          <img
            src={user?.avatar || 'https://via.placeholder.com/40'}
            alt="User avatar"
            className={styles.avatar}
          />
          <div className={styles.userInfo}>
            <p className={styles.userName}>{user?.name}</p>
            <p className={styles.userRole}>{user?.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}