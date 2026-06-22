import type { RsvpAction } from '@/state/actions/rsvp.actions';
import { initialRsvpState, type RsvpState } from '@/state/rsvp/rsvp.types';

function addEventId(ids: string[], eventId: string): string[] {
  if (ids.includes(eventId)) {
    return ids;
  }

  return [...ids, eventId];
}

function removeEventId(ids: string[], eventId: string): string[] {
  return ids.filter((id) => id !== eventId);
}

function addTogglingId(ids: string[], eventId: string): string[] {
  if (ids.includes(eventId)) {
    return ids;
  }

  return [...ids, eventId];
}

function removeTogglingId(ids: string[], eventId: string): string[] {
  return ids.filter((id) => id !== eventId);
}

/** Pure reducer for RSVP state with optimistic update support. */
export function rsvpReducer(state: RsvpState = initialRsvpState, action: RsvpAction): RsvpState {
  switch (action.type) {
    case 'HYDRATE_RSVP':
      return { ...state, rsvpedEventIds: action.payload, isHydrated: true };

    case 'TOGGLE_RSVP_OPTIMISTIC': {
      const { eventId, isRSVPed } = action.payload;
      const rsvpedEventIds = isRSVPed
        ? addEventId(state.rsvpedEventIds, eventId)
        : removeEventId(state.rsvpedEventIds, eventId);

      return {
        ...state,
        rsvpedEventIds,
        togglingEventIds: addTogglingId(state.togglingEventIds, eventId),
        lastError: null,
      };
    }

    case 'TOGGLE_RSVP_SUCCESS': {
      const { eventId, isRSVPed } = action.payload;
      const rsvpedEventIds = isRSVPed
        ? addEventId(state.rsvpedEventIds, eventId)
        : removeEventId(state.rsvpedEventIds, eventId);

      return {
        ...state,
        rsvpedEventIds,
        togglingEventIds: removeTogglingId(state.togglingEventIds, eventId),
        lastError: null,
      };
    }

    case 'TOGGLE_RSVP_ERROR': {
      const { eventId, previousIsRSVPed, error } = action.payload;
      const rsvpedEventIds = previousIsRSVPed
        ? addEventId(state.rsvpedEventIds, eventId)
        : removeEventId(state.rsvpedEventIds, eventId);

      return {
        ...state,
        rsvpedEventIds,
        togglingEventIds: removeTogglingId(state.togglingEventIds, eventId),
        lastError: error,
      };
    }

    case 'CLEAR_RSVP_ERROR':
      return { ...state, lastError: null };

    default:
      return state;
  }
}
