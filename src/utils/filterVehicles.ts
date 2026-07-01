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
    const formattedFields = [
      formatField(vehicle.make),
      formatField(vehicle.model),
      formatField(vehicle.year),
      formatField(vehicle.price),
    ];

    const rawNumericFields = [vehicle.year, vehicle.price]
      .filter((value): value is number => value !== null)
      .map((value) => value.toString());

    const searchableString = [...formattedFields, ...rawNumericFields]
      .map((field) => (field === dash ? '' : field))
      .join(' ')
      .toLowerCase();

    return searchableString.includes(trimmedQuery);
  });
};
