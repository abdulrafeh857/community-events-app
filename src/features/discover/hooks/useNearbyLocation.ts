import { useCallback } from 'react';
import { Alert, Platform } from 'react-native';
import * as Location from 'expo-location';

import type { Coordinates } from '@/models/coordinates';

type UseNearbyLocationOptions = {
  onLocationResolved: (location: Coordinates) => void;
  onPermissionDenied: () => void;
};

/** Requests device location for the nearby events geofence filter. */
export function useNearbyLocation({
  onLocationResolved,
  onPermissionDenied,
}: UseNearbyLocationOptions) {
  const requestLocation = useCallback(async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== Location.PermissionStatus.GRANTED) {
        onPermissionDenied();
        Alert.alert(
          'Location permission needed',
          'Enable location access to filter events near you.',
        );
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      onLocationResolved({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
    } catch {
      if (Platform.OS === 'web') {
        onLocationResolved({
          latitude: 25.1972,
          longitude: 55.2744,
        });
        return;
      }

      onPermissionDenied();
      Alert.alert('Unable to get location', 'Please try again or disable the nearby filter.');
    }
  }, [onLocationResolved, onPermissionDenied]);

  return { requestLocation };
}
