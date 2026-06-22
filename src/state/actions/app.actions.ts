import type { Category } from '@/models/category';
import type { Coordinates } from '@/models/coordinates';

export type SetNetworkStatusAction = {
  type: 'SET_NETWORK_STATUS';
  payload: boolean;
};

export type SetSelectedCategoryAction = {
  type: 'SET_SELECTED_CATEGORY';
  payload: Category | null;
};

export type SetLastSyncTimestampAction = {
  type: 'SET_LAST_SYNC_TIMESTAMP';
  payload: Date;
};

export type HydrateAppPreferencesAction = {
  type: 'HYDRATE_APP_PREFERENCES';
  payload: {
    selectedCategory: Category | null;
    nearbyFilterEnabled: boolean;
    userLocation: Coordinates | null;
    lastSyncTimestamp: Date | null;
  };
};

export type SetNearbyFilterAction = {
  type: 'SET_NEARBY_FILTER';
  payload: boolean;
};

export type SetUserLocationAction = {
  type: 'SET_USER_LOCATION';
  payload: Coordinates | null;
};

export type AppAction =
  | SetNetworkStatusAction
  | SetSelectedCategoryAction
  | SetLastSyncTimestampAction
  | HydrateAppPreferencesAction
  | SetNearbyFilterAction
  | SetUserLocationAction;
