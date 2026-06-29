import type { Vehicle } from '../types/vehicle';

export type SortKey = 'make' | 'model' | 'year' | 'price';
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  key: SortKey;
  direction: SortDirection;
}

const compareText = (left: string | null, right: string | null): number => {
  if (left === null && right === null) {
    return 0;
  }

  if (left === null) {
    return 1;
  }

  if (right === null) {
    return -1;
  }

  return left.localeCompare(right, undefined, { sensitivity: 'base' });
};

const compareNumber = (left: number | null, right: number | null): number => {
  if (left === null && right === null) {
    return 0;
  }

  if (left === null) {
    return 1;
  }

  if (right === null) {
    return -1;
  }

  return left - right;
};

const compareByKey = (left: Vehicle, right: Vehicle, key: SortKey): number => {
  switch (key) {
    case 'make':
      return compareText(left.make, right.make);
    case 'model':
      return compareText(left.model, right.model);
    case 'year':
      return compareNumber(left.year, right.year);
    case 'price':
      return compareNumber(left.price, right.price);
    default:
      return 0;
  }
};

const getValueBySortKey = (vehicle: Vehicle, key: SortKey) => {
  switch (key) {
    case 'make':
      return vehicle.make;
    case 'model':
      return vehicle.model;
    case 'year':
      return vehicle.year;
    case 'price':
      return vehicle.price;
    default:
      return null;
  }
};

export const sortVehicles = (
  vehicles: Vehicle[],
  sortConfig: SortConfig | null,
): Vehicle[] => {
  if (sortConfig === null) {
    return [...vehicles];
  }

  const directionMultiplier = sortConfig.direction === 'asc' ? 1 : -1;

  return [...vehicles].sort((left, right) => {
    const leftSortValue = getValueBySortKey(left, sortConfig.key);
    const rightSortValue = getValueBySortKey(right, sortConfig.key);

    if (leftSortValue === null && rightSortValue !== null) {
      return 1;
    }

    if (leftSortValue !== null && rightSortValue === null) {
      return -1;
    }

    const comparisonResult = compareByKey(left, right, sortConfig.key);

    if (comparisonResult !== 0) {
      return comparisonResult * directionMultiplier;
    }

    return left.id - right.id;
  });
};
