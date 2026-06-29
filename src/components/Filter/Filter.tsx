import { memo } from 'react';
import styles from './Filter.module.css';

interface FilterProps {
  value: string;
  onFilterChange: (query: string) => void;
}

export const Filter = memo(({ value, onFilterChange }: FilterProps) => {
  return (
    <div className={styles.filterWrapper}>
      <label htmlFor="vehicle-filter" className={styles.filterLabel}>
        Filter by all fields:
      </label>
      <input
        id="vehicle-filter"
        type="text"
        value={value}
        onChange={(e) => onFilterChange(e.target.value)}
        className={styles.filterInput}
        placeholder="Make, Model, Year, Price..."
      />
    </div>
  );
});
