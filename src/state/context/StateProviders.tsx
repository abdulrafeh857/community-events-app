import { useCallback } from 'react';

import { API_CONFIG } from '@/config/api';
import type { Category } from '@/models/category';
import type { Coordinates } from '@/models/coordinates';
import { AppProvider, useAppActionsContext, useAppStateContext } from '@/state/context/AppProvider';
import { EventProvider } from '@/state/context/EventProvider';
import { RSVPProvider } from '@/state/context/RSVPProvider';

type StateProvidersProps = {
  children: React.ReactNode;
};

function EventProviderBridge({ children }: StateProvidersProps) {
  const appState = useAppStateContext();
  const { markSynced } = useAppActionsContext();

  const getEventsParams = useCallback(() => {
    const params: {
      category?: Category;
      nearbyOnly?: boolean;
      userLocation?: Coordinates | null;
      radiusKm?: number;
    } = {};

    if (appState.selectedCategory !== null) {
      params.category = appState.selectedCategory;
    }

    if (appState.nearbyFilterEnabled && appState.userLocation !== null) {
      params.nearbyOnly = true;
      params.userLocation = appState.userLocation;
      params.radiusKm = API_CONFIG.nearbyRadiusKm;
    }

    return Object.keys(params).length > 0 ? params : undefined;
  }, [appState.nearbyFilterEnabled, appState.selectedCategory, appState.userLocation]);

  return (
    <EventProvider getEventsParams={getEventsParams} onSync={markSynced}>
      <RSVPProvider>{children}</RSVPProvider>
    </EventProvider>
  );
}

/** Composes all application state providers in the correct dependency order. */
export function StateProviders({ children }: StateProvidersProps) {
  return (
    <AppProvider>
      <EventProviderBridge>{children}</EventProviderBridge>
    </AppProvider>
  );
}

export type { Category };
