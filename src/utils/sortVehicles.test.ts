import { describe, expect, it } from 'vitest';
import type { Vehicle } from '../types/vehicle';
import { sortVehicles } from './sortVehicles';

const vehiclesFixture: Vehicle[] = [
  { id: 1, make: 'Toyota', model: 'Corolla', year: 2018, price: 22000 },
  { id: 2, make: 'audi', model: 'A4', year: 2020, price: null },
  { id: 3, make: null, model: 'Model S', year: null, price: 65000 },
  { id: 4, make: 'BMW', model: 'X3', year: 2019, price: 37000 },
];

describe('sortVehicles', () => {
  it('returns original order when sort config is null', () => {
    const sortedVehicles = sortVehicles(vehiclesFixture, null);

    expect(sortedVehicles.map((vehicle) => vehicle.id)).toEqual([1, 2, 3, 4]);
  });

  it('sorts text fields case-insensitively and puts nulls last', () => {
    const sortedVehicles = sortVehicles(vehiclesFixture, {
      key: 'make',
      direction: 'asc',
    });

    expect(sortedVehicles.map((vehicle) => vehicle.id)).toEqual([2, 4, 1, 3]);
  });

  it('sorts numeric fields in descending order and keeps nulls at the end', () => {
    const sortedVehicles = sortVehicles(vehiclesFixture, {
      key: 'year',
      direction: 'desc',
    });

    expect(sortedVehicles.map((vehicle) => vehicle.id)).toEqual([2, 4, 1, 3]);
  });
});
