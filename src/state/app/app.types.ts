import type { Coordinates } from '@/models/coordinates';
import type { Category } from '@/models/category';

/** Global application preferences and connectivity state. */
export type AppState = {
  isOnline: boolean;
  selectedCategory: Category | null;
  nearbyFilterEnabled: boolean;
  userLocation: Coordinates | null;
  lastSyncTimestamp: Date | null;
  isHydrated: boolean;
};

export const initialAppState: AppState = {
  isOnline: true,
  selectedCategory: null,
  nearbyFilterEnabled: false,
  userLocation: null,
  lastSyncTimestamp: null,
  isHydrated: false,
};
