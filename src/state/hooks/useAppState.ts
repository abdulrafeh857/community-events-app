import { useAppActionsContext, useAppStateContext } from '@/state/context/AppProvider';

/** Access global application state and preference actions. */
export function useAppState() {
  const state = useAppStateContext();
  const actions = useAppActionsContext();

  return {
    isOnline: state.isOnline,
    selectedCategory: state.selectedCategory,
    nearbyFilterEnabled: state.nearbyFilterEnabled,
    userLocation: state.userLocation,
    lastSyncTimestamp: state.lastSyncTimestamp,
    isHydrated: state.isHydrated,
    setNetworkStatus: actions.setNetworkStatus,
    setSelectedCategory: actions.setSelectedCategory,
    setNearbyFilterEnabled: actions.setNearbyFilterEnabled,
    setUserLocation: actions.setUserLocation,
    markSynced: actions.markSynced,
  };
}
