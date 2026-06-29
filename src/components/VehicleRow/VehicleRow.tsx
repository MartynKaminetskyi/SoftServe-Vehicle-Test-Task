import type { Vehicle } from '../../types/vehicle';
import { formatField } from '../../utils/formatField';
import styles from './VehicleRow.module.css';

interface VehicleRowProps {
  vehicle: Vehicle;
}

export const VehicleRow = ({ vehicle }: VehicleRowProps) => {
  return (
    <li className={styles.row}>
      <span>{formatField(vehicle.make)}</span>
      <span>{formatField(vehicle.model)}</span>
      <span>{formatField(vehicle.year)}</span>
      <span>{formatField(vehicle.price)}</span>
    </li>
  );
};
