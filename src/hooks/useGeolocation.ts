import { useState, useEffect, useCallback } from 'react';
import { getCurrentPosition, findNearestClinic, type Coordinates } from '@/utils/geolocation';
import { clinics } from '@/data/clinics';
import type { Clinic } from '@/types/booking';

interface UseGeolocationResult {
  location: Coordinates | null;
  nearestClinic: Clinic | null;
  error: string | null;
  isLoading: boolean;
  requestLocation: () => void;
}

export function useGeolocation(): UseGeolocationResult {
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [nearestClinic, setNearestClinic] = useState<Clinic | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const requestLocation = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const coords = await getCurrentPosition();
      setLocation(coords);
      const nearest = findNearestClinic(coords, clinics);
      setNearestClinic(nearest);
    } catch (err) {
      if (err instanceof GeolocationPositionError) {
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setError('Location permission denied. Please enable location access.');
            break;
          case err.POSITION_UNAVAILABLE:
            setError('Location information is unavailable.');
            break;
          case err.TIMEOUT:
            setError('Location request timed out.');
            break;
          default:
            setError('An unknown error occurred.');
        }
      } else {
        setError('Failed to get location.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  return {
    location,
    nearestClinic,
    error,
    isLoading,
    requestLocation,
  };
}
