import type { Vehicle } from '../../types/vehicle';
import { VehicleRow } from '../VehicleRow/VehicleRow';
import styles from './VehicleList.module.css';

interface VehicleListProps {
  vehicles: Vehicle[];
}

export const VehicleList = ({ vehicles }: VehicleListProps) => {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Vehicle List</h1>
      <div className={styles.header}>
        <span>Make</span>
        <span>Model</span>
        <span>Year</span>
        <span>Price</span>
      </div>
      <ul className={styles.list}>
        {vehicles.map((vehicle) => {
          return <VehicleRow key={vehicle.id} vehicle={vehicle} />;
        })}
      </ul>
    </div>
  );
};
