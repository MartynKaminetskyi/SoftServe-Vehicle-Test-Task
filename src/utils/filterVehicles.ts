import type { Vehicle } from '../types/vehicle';
import { formatField, dash } from './formatter';

export const filterVehicles = (
  vehicles: Vehicle[],
  query: string,
): Vehicle[] => {
  const trimmedQuery = query.trim().toLowerCase();

  if (trimmedQuery.length === 0) {
    return [...vehicles];
  }

  return vehicles.filter((vehicle) => {
    const searchableString = [
      formatField(vehicle.make),
      formatField(vehicle.model),
      formatField(vehicle.year),
      formatField(vehicle.price),
    ]
      .map((field) => (field === dash ? '' : field))
      .join(' ')
      .toLowerCase();

    return searchableString.includes(trimmedQuery);
  });
};
