import { ReactNode } from 'react';
import styles from './Table.module.css';

type TableProps = {
  children: ReactNode;
};

type TableHeaderProps = {
  children: ReactNode;
};

type TableBodyProps = {
  children: ReactNode;
};

type TableRowProps = {
  children: ReactNode;
  onClick?: () => void;
};

type TableCellProps = {
  children: ReactNode;
  className?: string;
};

type TableHeadProps = {
  children: ReactNode;
  className?: string;
};

export function Table({ children }: TableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children }: TableHeaderProps) {
  return <thead className={styles.header}>{children}</thead>;
}

export function TableBody({ children }: TableBodyProps) {
  return <tbody className={styles.body}>{children}</tbody>;
}

export function TableRow({ children, onClick }: TableRowProps) {
  return (
    <tr 
      className={`${styles.row} ${onClick ? styles.clickable : ''}`}
      onClick={onClick}
    >
      {children}
    </tr>
  );
}

export function TableHead({ children, className = '' }: TableHeadProps) {
  return <th className={`${styles.head} ${className}`}>{children}</th>;
}

export function TableCell({ children, className = '' }: TableCellProps) {
  return <td className={`${styles.cell} ${className}`}>{children}</td>;
}