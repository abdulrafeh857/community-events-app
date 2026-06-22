import type { AppAction } from '@/state/actions/app.actions';
import { initialAppState, type AppState } from '@/state/app/app.types';

/** Pure reducer for global application state. */
export function appReducer(state: AppState = initialAppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_NETWORK_STATUS':
      return { ...state, isOnline: action.payload };

    case 'SET_SELECTED_CATEGORY':
      return { ...state, selectedCategory: action.payload };

    case 'SET_LAST_SYNC_TIMESTAMP':
      return { ...state, lastSyncTimestamp: action.payload };

    case 'HYDRATE_APP_PREFERENCES':
      return {
        ...state,
        selectedCategory: action.payload.selectedCategory,
        nearbyFilterEnabled: action.payload.nearbyFilterEnabled,
        userLocation: action.payload.userLocation,
        lastSyncTimestamp: action.payload.lastSyncTimestamp,
        isHydrated: true,
      };

    case 'SET_NEARBY_FILTER':
      return { ...state, nearbyFilterEnabled: action.payload };

    case 'SET_USER_LOCATION':
      return { ...state, userLocation: action.payload };

    default:
      return state;
  }
}
