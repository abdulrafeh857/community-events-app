import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import { normalizeError } from '@/network/error-handler';
import type { EventService } from '@/services/contracts/event-service';
import { eventService as defaultEventService } from '@/services/instances';
import { rsvpReducer } from '@/state/reducers/rsvp.reducer';
import { initialRsvpState, type RsvpState } from '@/state/rsvp/rsvp.types';
import { useEventActionsContext } from '@/state/context/EventProvider';
import { isEventRsvped } from '@/state/utils/event-rsvp';
import { loadRsvpedEventIds, saveRsvpedEventIds } from '@/state/utils/persistence';

type RsvpActions = {
  toggleRSVP: (eventId: string, currentIsRSVPed?: boolean) => Promise<void>;
  clearError: () => void;
  isRSVPed: (eventId: string) => boolean;
  isToggling: (eventId: string) => boolean;
};

type RSVPProviderProps = {
  children: ReactNode;
  eventService?: EventService;
};

const RsvpStateContext = createContext<RsvpState | null>(null);
const RsvpActionsContext = createContext<RsvpActions | null>(null);

export function RSVPProvider({ children, eventService = defaultEventService }: RSVPProviderProps) {
  const [state, dispatch] = useReducer(rsvpReducer, initialRsvpState);
  const { updateEventRsvpStatus } = useEventActionsContext();

  useEffect(() => {
    let isMounted = true;

    async function hydrateRsvpState() {
      const rsvpedEventIds = await loadRsvpedEventIds();

      if (!isMounted) {
        return;
      }

      dispatch({ type: 'HYDRATE_RSVP', payload: rsvpedEventIds });
    }

    void hydrateRsvpState();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!state.isHydrated) {
      return;
    }

    void saveRsvpedEventIds(state.rsvpedEventIds);
  }, [state.isHydrated, state.rsvpedEventIds]);

  const isRSVPed = useCallback(
    (eventId: string) => isEventRsvped(state.rsvpedEventIds, eventId),
    [state.rsvpedEventIds],
  );

  const isToggling = useCallback(
    (eventId: string) => state.togglingEventIds.includes(eventId),
    [state.togglingEventIds],
  );

  const toggleRSVP = useCallback(
    async (eventId: string, currentIsRSVPed?: boolean) => {
      const previousIsRSVPed = currentIsRSVPed ?? isEventRsvped(state.rsvpedEventIds, eventId);
      const nextIsRSVPed = !previousIsRSVPed;

      dispatch({
        type: 'TOGGLE_RSVP_OPTIMISTIC',
        payload: { eventId, isRSVPed: nextIsRSVPed },
      });
      updateEventRsvpStatus(eventId, nextIsRSVPed);

      try {
        const rsvp = await eventService.toggleRSVP(eventId);
        const confirmedIsRSVPed = rsvp.status === 'going';

        dispatch({
          type: 'TOGGLE_RSVP_SUCCESS',
          payload: { eventId, isRSVPed: confirmedIsRSVPed },
        });
        updateEventRsvpStatus(eventId, confirmedIsRSVPed);
      } catch (error) {
        const applicationError = normalizeError(error);

        dispatch({
          type: 'TOGGLE_RSVP_ERROR',
          payload: { eventId, previousIsRSVPed, error: applicationError },
        });
        updateEventRsvpStatus(eventId, previousIsRSVPed);
      }
    },
    [eventService, state.rsvpedEventIds, updateEventRsvpStatus],
  );

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_RSVP_ERROR' });
  }, []);

  const actions = useMemo(
    () => ({ toggleRSVP, clearError, isRSVPed, isToggling }),
    [clearError, isRSVPed, isToggling, toggleRSVP],
  );

  return (
    <RsvpStateContext.Provider value={state}>
      <RsvpActionsContext.Provider value={actions}>{children}</RsvpActionsContext.Provider>
    </RsvpStateContext.Provider>
  );
}

export function useRsvpStateContext(): RsvpState {
  const context = useContext(RsvpStateContext);

  if (context === null) {
    throw new Error('useRsvpStateContext must be used within RSVPProvider');
  }

  return context;
}

export function useRsvpActionsContext(): RsvpActions {
  const context = useContext(RsvpActionsContext);

  if (context === null) {
    throw new Error('useRsvpActionsContext must be used within RSVPProvider');
  }

  return context;
}
