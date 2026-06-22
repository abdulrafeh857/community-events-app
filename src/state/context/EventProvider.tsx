import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';

import type { Event } from '@/models/event';
import { normalizeError } from '@/network/error-handler';
import type { CreateEventInput } from '@/services/contracts/create-event';
import type { EventService, GetEventsParams } from '@/services/contracts/event-service';
import { eventService as defaultEventService } from '@/services/instances';
import type { EventAction } from '@/state/actions/event.actions';
import { eventReducer } from '@/state/reducers/event.reducer';
import { initialEventsState, type EventsState } from '@/state/events/event.types';

type EventActions = {
  fetchEvents: (params?: GetEventsParams) => Promise<void>;
  refreshEvents: (params?: GetEventsParams) => Promise<void>;
  fetchEventById: (eventId: string) => Promise<void>;
  fetchAttendees: (eventId: string) => Promise<void>;
  createEvent: (input: CreateEventInput) => Promise<Event>;
  selectEvent: (event: Event | null) => void;
  updateEventRsvpStatus: (eventId: string, isRSVPed: boolean) => void;
};

type EventProviderProps = {
  children: ReactNode;
  eventService?: EventService;
  getEventsParams?: () => GetEventsParams | undefined;
  onSync?: () => void;
};

const EventStateContext = createContext<EventsState | null>(null);
const EventActionsContext = createContext<EventActions | null>(null);
const EventDispatchContext = createContext<Dispatch<EventAction> | null>(null);

export function EventProvider({
  children,
  eventService = defaultEventService,
  getEventsParams,
  onSync,
}: EventProviderProps) {
  const [state, dispatch] = useReducer(eventReducer, initialEventsState);

  const fetchEvents = useCallback(
    async (params?: GetEventsParams) => {
      dispatch({ type: 'FETCH_EVENTS_START' });

      try {
        const response = await eventService.getEvents(params);
        const { items, ...pagination } = response;

        dispatch({
          type: 'FETCH_EVENTS_SUCCESS',
          payload: { events: items, pagination },
        });
        onSync?.();
      } catch (error) {
        dispatch({ type: 'FETCH_EVENTS_ERROR', payload: normalizeError(error) });
      }
    },
    [eventService, onSync],
  );

  const refreshEvents = useCallback(
    async (params?: GetEventsParams) => {
      dispatch({ type: 'REFRESH_EVENTS_START' });

      try {
        const response = await eventService.getEvents(params);
        const { items, ...pagination } = response;

        dispatch({
          type: 'REFRESH_EVENTS_SUCCESS',
          payload: { events: items, pagination },
        });
        onSync?.();
      } catch (error) {
        dispatch({ type: 'REFRESH_EVENTS_ERROR', payload: normalizeError(error) });
      }
    },
    [eventService, onSync],
  );

  const fetchEventById = useCallback(
    async (eventId: string) => {
      dispatch({ type: 'FETCH_EVENT_START' });

      try {
        const event = await eventService.getEvent(eventId);
        dispatch({ type: 'FETCH_EVENT_SUCCESS', payload: event });
      } catch (error) {
        dispatch({ type: 'FETCH_EVENT_ERROR', payload: normalizeError(error) });
      }
    },
    [eventService],
  );

  const fetchAttendees = useCallback(
    async (eventId: string) => {
      dispatch({ type: 'FETCH_ATTENDEES_START' });

      try {
        const attendees = await eventService.getAttendees(eventId);
        dispatch({ type: 'FETCH_ATTENDEES_SUCCESS', payload: attendees });
      } catch (error) {
        dispatch({ type: 'FETCH_ATTENDEES_ERROR', payload: normalizeError(error) });
      }
    },
    [eventService],
  );

  const createEvent = useCallback(
    async (input: CreateEventInput) => {
      const event = await eventService.createEvent(input);
      dispatch({ type: 'ADD_EVENT', payload: event });
      return event;
    },
    [eventService],
  );

  const selectEvent = useCallback((event: Event | null) => {
    dispatch({ type: 'SET_SELECTED_EVENT', payload: event });
  }, []);

  const updateEventRsvpStatus = useCallback((eventId: string, isRSVPed: boolean) => {
    dispatch({ type: 'UPDATE_EVENT_RSVP_STATUS', payload: { eventId, isRSVPed } });
  }, []);

  const actions = useMemo(
    () => ({
      fetchEvents,
      refreshEvents,
      fetchEventById,
      fetchAttendees,
      createEvent,
      selectEvent,
      updateEventRsvpStatus,
    }),
    [
      createEvent,
      fetchAttendees,
      fetchEventById,
      fetchEvents,
      refreshEvents,
      selectEvent,
      updateEventRsvpStatus,
    ],
  );

  const resolvedGetEventsParams = getEventsParams;

  const boundActions = useMemo(
    () => ({
      ...actions,
      fetchEvents: (params?: GetEventsParams) =>
        actions.fetchEvents(params ?? resolvedGetEventsParams?.()),
      refreshEvents: (params?: GetEventsParams) =>
        actions.refreshEvents(params ?? resolvedGetEventsParams?.()),
    }),
    [actions, resolvedGetEventsParams],
  );

  return (
    <EventDispatchContext.Provider value={dispatch}>
      <EventStateContext.Provider value={state}>
        <EventActionsContext.Provider value={boundActions}>{children}</EventActionsContext.Provider>
      </EventStateContext.Provider>
    </EventDispatchContext.Provider>
  );
}

export function useEventsStateContext(): EventsState {
  const context = useContext(EventStateContext);

  if (context === null) {
    throw new Error('useEventsStateContext must be used within EventProvider');
  }

  return context;
}

export function useEventActionsContext(): EventActions {
  const context = useContext(EventActionsContext);

  if (context === null) {
    throw new Error('useEventActionsContext must be used within EventProvider');
  }

  return context;
}

export function useEventDispatchContext(): Dispatch<EventAction> {
  const context = useContext(EventDispatchContext);

  if (context === null) {
    throw new Error('useEventDispatchContext must be used within EventProvider');
  }

  return context;
}
