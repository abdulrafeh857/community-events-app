import type { EventAction } from '@/state/actions/event.actions';
import { initialEventsState, type EventsState } from '@/state/events/event.types';
import { applyRsvpToEvent, applyRsvpToEventList } from '@/state/utils/event-rsvp';

/** Pure reducer for event list and selected event state. */
export function eventReducer(
  state: EventsState = initialEventsState,
  action: EventAction,
): EventsState {
  switch (action.type) {
    case 'FETCH_EVENTS_START':
      return { ...state, list: { status: 'loading' } };

    case 'FETCH_EVENTS_SUCCESS':
      return {
        ...state,
        list: { status: 'success', data: action.payload.events },
        pagination: action.payload.pagination,
      };

    case 'FETCH_EVENTS_ERROR':
      return { ...state, list: { status: 'error', error: action.payload } };

    case 'REFRESH_EVENTS_START':
      if (state.list.status === 'success') {
        return { ...state, list: { status: 'refreshing', data: state.list.data } };
      }

      return { ...state, list: { status: 'loading' } };

    case 'REFRESH_EVENTS_SUCCESS':
      return {
        ...state,
        list: { status: 'success', data: action.payload.events },
        pagination: action.payload.pagination,
      };

    case 'REFRESH_EVENTS_ERROR':
      if (state.list.status === 'refreshing') {
        return { ...state, list: { status: 'success', data: state.list.data } };
      }

      return { ...state, list: { status: 'error', error: action.payload } };

    case 'SET_SELECTED_EVENT':
      if (action.payload === null) {
        return { ...state, selectedEvent: { status: 'idle' } };
      }

      return { ...state, selectedEvent: { status: 'success', data: action.payload } };

    case 'FETCH_EVENT_START':
      return { ...state, selectedEvent: { status: 'loading' } };

    case 'FETCH_EVENT_SUCCESS':
      return { ...state, selectedEvent: { status: 'success', data: action.payload } };

    case 'FETCH_EVENT_ERROR':
      return { ...state, selectedEvent: { status: 'error', error: action.payload } };

    case 'UPDATE_EVENT_RSVP_STATUS': {
      const { eventId, isRSVPed } = action.payload;

      const nextState: EventsState = { ...state };

      if (state.list.status === 'success' || state.list.status === 'refreshing') {
        nextState.list = {
          ...state.list,
          data: applyRsvpToEventList(state.list.data, eventId, isRSVPed),
        };
      }

      if (state.selectedEvent.status === 'success' && state.selectedEvent.data?.id === eventId) {
        nextState.selectedEvent = {
          status: 'success',
          data: applyRsvpToEvent(state.selectedEvent.data, isRSVPed),
        };
      }

      return nextState;
    }

    case 'FETCH_ATTENDEES_START':
      return { ...state, attendees: { status: 'loading' } };

    case 'FETCH_ATTENDEES_SUCCESS':
      return { ...state, attendees: { status: 'success', data: action.payload } };

    case 'FETCH_ATTENDEES_ERROR':
      return { ...state, attendees: { status: 'error', error: action.payload } };

    case 'ADD_EVENT':
      if (state.list.status === 'success' || state.list.status === 'refreshing') {
        return {
          ...state,
          list: { status: 'success', data: [action.payload, ...state.list.data] },
        };
      }

      return {
        ...state,
        list: { status: 'success', data: [action.payload] },
      };

    default:
      return state;
  }
}
