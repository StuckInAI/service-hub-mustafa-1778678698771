import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';
import Card from './Card';
import styles from './StatCard.module.css';

type StatCardProps = {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'positive' | 'negative';
  };
  icon: LucideIcon;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
};

export default function StatCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  color = 'blue' 
}: StatCardProps) {
  return (
    <Card className={styles.statCard}>
      <div className={styles.header}>
        <div className={styles.content}>
          <p className={styles.title}>{title}</p>
          <p className={styles.value}>{value}</p>
          {change && (
            <div className={`${styles.change} ${styles[change.type]}`}>
              {change.type === 'positive' ? '+' : ''}{change.value}%
              <span className={styles.changeText}>from last month</span>
            </div>
          )}
        </div>
        <div className={`${styles.iconWrapper} ${styles[color]}`}>
          <Icon size={24} />
        </div>
      </div>
    </Card>
  );
}