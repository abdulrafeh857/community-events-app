import type { Coordinates } from '@/models/coordinates';

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/** Returns the great-circle distance between two coordinates in kilometres. */
export function getDistanceKm(from: Coordinates, to: Coordinates): number {
  const latDelta = toRadians(to.latitude - from.latitude);
  const lngDelta = toRadians(to.longitude - from.longitude);
  const fromLat = toRadians(from.latitude);
  const toLat = toRadians(to.latitude);

  const haversine =
    Math.sin(latDelta / 2) ** 2 + Math.cos(fromLat) * Math.cos(toLat) * Math.sin(lngDelta / 2) ** 2;

  return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

/** Returns true when coordinates are within the given radius in kilometres. */
export function isWithinRadiusKm(from: Coordinates, to: Coordinates, radiusKm: number): boolean {
  return getDistanceKm(from, to) <= radiusKm;
}
