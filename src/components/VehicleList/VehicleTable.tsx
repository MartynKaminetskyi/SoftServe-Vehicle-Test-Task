import { useState, useMemo, useCallback } from 'react';
import type { AriaAttributes } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import type { Vehicle } from '../../types/vehicle';
import { VehicleTableRow } from '../VehicleRow/VehicleTableRow';
import { Filter } from '../Filter/Filter';
import { filterVehicles } from '../../utils/filterVehicles';
import {
  sortVehicles,
  type SortConfig,
  type SortKey,
} from '../../utils/sortVehicles';
import styles from './VehicleTable.module.css';

interface VehicleTableProps {
  vehicles: Vehicle[];
  onPriceUpdate: (id: number, price: number | null) => Promise<void>;
  savingVehicleIds: number[];
}

export const VehicleTable = ({
  vehicles,
  onPriceUpdate,
  savingVehicleIds,
}: VehicleTableProps) => {
  const [filterQuery, setFilterQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const debouncedFilterQuery = useDebounce(filterQuery, 300);

  const handleFilterChange = useCallback((query: string) => {
    setFilterQuery(query);
  }, []);

  const filteredVehicles = useMemo(() => {
    return filterVehicles(vehicles, debouncedFilterQuery);
  }, [vehicles, debouncedFilterQuery]);

  const sortedVehicles = useMemo(() => {
    return sortVehicles(filteredVehicles, sortConfig);
  }, [filteredVehicles, sortConfig]);

  const handleSortChange = useCallback((sortKey: SortKey) => {
    setSortConfig((currentSortConfig) => {
      if (currentSortConfig === null || currentSortConfig.key !== sortKey) {
        return { key: sortKey, direction: 'asc' };
      }

      if (currentSortConfig.direction === 'asc') {
        return { key: sortKey, direction: 'desc' };
      }

      return null;
    });
  }, []);

  const getSortAriaSort = (sortKey: SortKey): AriaAttributes['aria-sort'] => {
    if (sortConfig === null || sortConfig.key !== sortKey) {
      return 'none';
    }

    return sortConfig.direction === 'asc' ? 'ascending' : 'descending';
  };

  const getSortIndicator = (sortKey: SortKey): string => {
    if (sortConfig === null || sortConfig.key !== sortKey) {
      return '↕';
    }

    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  return (
    <>
      <Filter value={filterQuery} onFilterChange={handleFilterChange} />
      <table className={styles.table}>
        <caption className={styles.caption}>Vehicle List</caption>
        <thead>
          <tr className={styles.header}>
            <th aria-sort={getSortAriaSort('make')}>
              <button
                type="button"
                className={styles.sortButton}
                onClick={() => handleSortChange('make')}
              >
                Make{' '}
                <span className={styles.sortIndicator}>
                  {getSortIndicator('make')}
                </span>
              </button>
            </th>
            <th aria-sort={getSortAriaSort('model')}>
              <button
                type="button"
                className={styles.sortButton}
                onClick={() => handleSortChange('model')}
              >
                Model{' '}
                <span className={styles.sortIndicator}>
                  {getSortIndicator('model')}
                </span>
              </button>
            </th>
            <th aria-sort={getSortAriaSort('year')}>
              <button
                type="button"
                className={styles.sortButton}
                onClick={() => handleSortChange('year')}
              >
                Year{' '}
                <span className={styles.sortIndicator}>
                  {getSortIndicator('year')}
                </span>
              </button>
            </th>
            <th aria-sort={getSortAriaSort('price')}>
              <button
                type="button"
                className={styles.sortButton}
                onClick={() => handleSortChange('price')}
              >
                Price{' '}
                <span className={styles.sortIndicator}>
                  {getSortIndicator('price')}
                </span>
              </button>
            </th>
          </tr>
        </thead>
        <tbody className={styles.tableBody}>
          {sortedVehicles.length === 0 ? (
            <tr>
              <td colSpan={4} className={styles.emptyMessageCell}>
                {vehicles.length === 0
                  ? 'No vehicles available.'
                  : 'No vehicles found matching your criteria.'}
              </td>
            </tr>
          ) : (
            sortedVehicles.map((vehicle) => (
              <VehicleTableRow
                key={vehicle.id}
                vehicle={vehicle}
                onPriceUpdate={onPriceUpdate}
                isSaving={savingVehicleIds.includes(vehicle.id)}
              />
            ))
          )}
        </tbody>
      </table>
    </>
  );
};
