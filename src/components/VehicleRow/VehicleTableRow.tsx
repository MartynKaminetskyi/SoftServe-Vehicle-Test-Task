import type { Vehicle } from '../../types/vehicle';
import { formatField } from '../../utils/formatter';
import styles from './VehicleTableRow.module.css';

interface VehicleTableRowProps {
  vehicle: Vehicle;
}

export const VehicleTableRow = ({ vehicle }: VehicleTableRowProps) => {
  return (
    <tr className={styles.row}>
      <td>{formatField(vehicle.make)}</td>
      <td>{formatField(vehicle.model)}</td>
      <td>{formatField(vehicle.year)}</td>
      <td>{formatField(vehicle.price)}</td>
    </tr>
  );
};
