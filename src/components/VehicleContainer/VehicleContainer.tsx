import { useVehicles } from '../../hooks/useVehicles';
import { VehicleList } from '../VehicleList/VehicleList';
import styles from './VehicleContainer.module.css';

export const VehicleContainer = () => {
  const { vehicles, isLoading, error } = useVehicles();

  return (
    <section className={styles.container}>
      {isLoading && <p className={styles.status}>Loading...</p>}
      {error !== null && <p className={styles.status}>{error}</p>}
      {!isLoading && error === null && <VehicleList vehicles={vehicles} />}
    </section>
  );
};
