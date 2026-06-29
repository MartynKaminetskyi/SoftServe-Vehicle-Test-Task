import { useState, useMemo, useCallback } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import type { Vehicle } from '../../types/vehicle';
import { VehicleTableRow } from '../VehicleRow/VehicleTableRow';
import { Filter } from '../Filter/Filter';
import { filterVehicles } from '../../utils/filterVehicles';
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
  const debouncedFilterQuery = useDebounce(filterQuery, 300);

  const handleFilterChange = useCallback((query: string) => {
    setFilterQuery(query);
  }, []);

  const filteredVehicles = useMemo(() => {
    return filterVehicles(vehicles, debouncedFilterQuery);
  }, [vehicles, debouncedFilterQuery]);

  return (
    <>
      <Filter value={filterQuery} onFilterChange={handleFilterChange} />
      <table className={styles.table}>
        <caption className={styles.caption}>Vehicle List</caption>
        <thead>
          <tr className={styles.header}>
            <th>Make</th>
            <th>Model</th>
            <th>Year</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody className={styles.tableBody}>
          {filteredVehicles.length === 0 ? (
            <tr>
              <td colSpan={4} className={styles.emptyMessageCell}>
                {vehicles.length === 0
                  ? 'No vehicles available.'
                  : 'No vehicles found matching your criteria.'}
              </td>
            </tr>
          ) : (
            filteredVehicles.map((vehicle) => (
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
