import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import type { Category } from '@/models/category';
import type { Coordinates } from '@/models/coordinates';
import { appReducer } from '@/state/reducers/app.reducer';
import { initialAppState, type AppState } from '@/state/app/app.types';
import {
  loadLastSyncTimestamp,
  loadNearbyFilterEnabled,
  loadSelectedCategory,
  loadUserLocation,
  saveLastSyncTimestamp,
  saveNearbyFilterEnabled,
  saveSelectedCategory,
  saveUserLocation,
} from '@/state/utils/persistence';

type AppContextValue = {
  state: AppState;
  setNetworkStatus: (isOnline: boolean) => void;
  setSelectedCategory: (category: Category | null) => void;
  setNearbyFilterEnabled: (enabled: boolean) => void;
  setUserLocation: (location: Coordinates | null) => void;
  markSynced: () => void;
};

const AppStateContext = createContext<AppState | null>(null);
const AppActionsContext = createContext<Pick<
  AppContextValue,
  | 'setNetworkStatus'
  | 'setSelectedCategory'
  | 'setNearbyFilterEnabled'
  | 'setUserLocation'
  | 'markSynced'
> | null>(null);

type AppProviderProps = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialAppState);

  useEffect(() => {
    let isMounted = true;

    async function hydratePreferences() {
      const [selectedCategory, lastSyncTimestamp, nearbyFilterEnabled, userLocation] =
        await Promise.all([
          loadSelectedCategory(),
          loadLastSyncTimestamp(),
          loadNearbyFilterEnabled(),
          loadUserLocation(),
        ]);

      if (!isMounted) {
        return;
      }

      dispatch({
        type: 'HYDRATE_APP_PREFERENCES',
        payload: { selectedCategory, lastSyncTimestamp, nearbyFilterEnabled, userLocation },
      });
    }

    void hydratePreferences();

    return () => {
      isMounted = false;
    };
  }, []);

  const setNetworkStatus = useCallback((isOnline: boolean) => {
    dispatch({ type: 'SET_NETWORK_STATUS', payload: isOnline });
  }, []);

  const setSelectedCategory = useCallback((category: Category | null) => {
    dispatch({ type: 'SET_SELECTED_CATEGORY', payload: category });
    void saveSelectedCategory(category);
  }, []);

  const setNearbyFilterEnabled = useCallback((enabled: boolean) => {
    dispatch({ type: 'SET_NEARBY_FILTER', payload: enabled });
    void saveNearbyFilterEnabled(enabled);
  }, []);

  const setUserLocation = useCallback((location: Coordinates | null) => {
    dispatch({ type: 'SET_USER_LOCATION', payload: location });
    void saveUserLocation(location);
  }, []);

  const markSynced = useCallback(() => {
    const timestamp = new Date();
    dispatch({ type: 'SET_LAST_SYNC_TIMESTAMP', payload: timestamp });
    void saveLastSyncTimestamp(timestamp);
  }, []);

  const actions = useMemo(
    () => ({
      setNetworkStatus,
      setSelectedCategory,
      setNearbyFilterEnabled,
      setUserLocation,
      markSynced,
    }),
    [markSynced, setNearbyFilterEnabled, setNetworkStatus, setSelectedCategory, setUserLocation],
  );

  return (
    <AppStateContext.Provider value={state}>
      <AppActionsContext.Provider value={actions}>{children}</AppActionsContext.Provider>
    </AppStateContext.Provider>
  );
}

export function useAppStateContext(): AppState {
  const context = useContext(AppStateContext);

  if (context === null) {
    throw new Error('useAppStateContext must be used within AppProvider');
  }

  return context;
}

export function useAppActionsContext(): Pick<
  AppContextValue,
  | 'setNetworkStatus'
  | 'setSelectedCategory'
  | 'setNearbyFilterEnabled'
  | 'setUserLocation'
  | 'markSynced'
> {
  const context = useContext(AppActionsContext);

  if (context === null) {
    throw new Error('useAppActionsContext must be used within AppProvider');
  }

  return context;
}
