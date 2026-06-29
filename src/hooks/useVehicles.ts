import { useEffect, useState } from 'react';
import { fetchVehicles } from '../api/vehicles.api';
import type { Vehicle } from '../types/vehicle';

interface UseVehiclesResult {
  vehicles: Vehicle[];
  isLoading: boolean;
  error: string | null;
}

export const useVehicles = (): UseVehiclesResult => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadVehicles = async (): Promise<void> => {
      try {
        const fetchedVehicles = await fetchVehicles();
        setVehicles(fetchedVehicles);
      } catch {
        setError('Failed to load vehicles. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadVehicles();
  }, []);

  return {
    vehicles,
    isLoading,
    error,
  };
};
