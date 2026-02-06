import type { Clinic } from '@/types/booking';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export function calculateDistance(
  coord1: Coordinates,
  coord2: Coordinates
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(coord2.latitude - coord1.latitude);
  const dLon = toRad(coord2.longitude - coord1.longitude);
  const lat1 = toRad(coord1.latitude);
  const lat2 = toRad(coord2.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(value: number): number {
  return (value * Math.PI) / 180;
}

export function findNearestClinic(
  userLocation: Coordinates,
  clinics: Clinic[]
): Clinic | null {
  if (clinics.length === 0) return null;

  let nearestClinic = clinics[0];
  let minDistance = calculateDistance(userLocation, {
    latitude: clinics[0].latitude,
    longitude: clinics[0].longitude,
  });

  for (let i = 1; i < clinics.length; i++) {
    const distance = calculateDistance(userLocation, {
      latitude: clinics[i].latitude,
      longitude: clinics[i].longitude,
    });
    if (distance < minDistance) {
      minDistance = distance;
      nearestClinic = clinics[i];
    }
  }

  return nearestClinic;
}

export function getCurrentPosition(): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
}
