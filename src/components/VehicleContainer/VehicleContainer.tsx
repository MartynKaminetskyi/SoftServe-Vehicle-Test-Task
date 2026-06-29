import { useCallback, useMemo, useState } from 'react';
import { updateVehiclePrice } from '../../api/vehicles.api';
import { useVehicles } from '../../hooks/useVehicles';
import { VehicleTable } from '../VehicleList/VehicleTable';
import styles from './VehicleContainer.module.css';

export const VehicleContainer = () => {
  const { vehicles, isLoading, error } = useVehicles();
  const [priceEdits, setPriceEdits] = useState<Record<number, number | null>>(
    {},
  );
  const [savingVehicleIds, setSavingVehicleIds] = useState<number[]>([]);

  const handlePriceUpdate = useCallback(
    async (id: number, price: number | null) => {
      setSavingVehicleIds((currentIds) => [...currentIds, id]);

      try {
        const updatedVehicle = await updateVehiclePrice(id, price);
        setPriceEdits((currentEdits) => ({
          ...currentEdits,
          [updatedVehicle.id]: updatedVehicle.price,
        }));
      } finally {
        setSavingVehicleIds((currentIds) =>
          currentIds.filter((vehicleId) => vehicleId !== id),
        );
      }
    },
    [],
  );

  const editableVehicles = useMemo(
    () =>
      vehicles.map((vehicle) =>
        Object.hasOwn(priceEdits, vehicle.id)
          ? { ...vehicle, price: priceEdits[vehicle.id] }
          : vehicle,
      ),
    [vehicles, priceEdits],
  );

  return (
    <section className={styles.container}>
      {isLoading && <p className={styles.status}>Loading...</p>}
      {error !== null && <p className={styles.status}>{error}</p>}
      {!isLoading && error === null && (
        <VehicleTable
          vehicles={editableVehicles}
          onPriceUpdate={handlePriceUpdate}
          savingVehicleIds={savingVehicleIds}
        />
      )}
    </section>
  );
};
