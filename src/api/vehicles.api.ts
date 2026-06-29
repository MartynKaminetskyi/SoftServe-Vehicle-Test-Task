import type { VehicleResponseDto, Vehicle } from '../types/vehicle';
import { mapVehicleDtoToEntity } from './vehicle.mapper';

const API_DELAY_MS = 1000;

const rawVehiclesStore: VehicleResponseDto[] = [
  { id: 1, make: 'Toyota', model: 'Corolla', year: 2015, price: null },
  { id: 2, make: 'Jeep', model: 'Wrangler', year: 2019, price: 30000 },
  { id: 3, make: 'Audi', model: 'A4', year: 2017, price: 25000 },
  { id: 4, make: 'Jeep', model: 'Cherokee', year: 2020, price: null },
  { id: 5, make: 'BMW', model: 'X3', year: 2018, price: 37000 },
  { id: 6, make: 'Ford', model: 'Mustang', year: null, price: 38000 },
  { id: 7, make: null, model: 'Model S', year: 2021, price: 65000 },
  { id: 8, make: 'Nissan', model: '', year: 2017, price: null },
];

const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

export const fetchVehicles = async (): Promise<Vehicle[]> => {
  await delay(API_DELAY_MS);
  return rawVehiclesStore.map(mapVehicleDtoToEntity);
};

export const updateVehiclePrice = async (
  id: number,
  price: number | null,
): Promise<Vehicle> => {
  const vehicleIndex = rawVehiclesStore.findIndex(
    (vehicle) => vehicle.id === id,
  );

  if (vehicleIndex === -1) {
    throw new Error('Vehicle not found.');
  }

  rawVehiclesStore[vehicleIndex] = {
    ...rawVehiclesStore[vehicleIndex],
    price,
  };

  await delay(API_DELAY_MS);
  return mapVehicleDtoToEntity(rawVehiclesStore[vehicleIndex]);
};
