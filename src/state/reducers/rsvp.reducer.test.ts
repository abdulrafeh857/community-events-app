import type { ApplicationError } from '@/models/error';
import { initialRsvpState } from '@/state/rsvp/rsvp.types';
import { rsvpReducer } from '@/state/reducers/rsvp.reducer';

const applicationError: ApplicationError = {
  code: 'NETWORK_ERROR',
  message: 'Network unavailable',
  status: null,
  retryable: true,
  timestamp: new Date('2025-06-01T12:00:00.000Z'),
};

describe('rsvpReducer', () => {
  it('hydrates RSVP ids from persistence', () => {
    const nextState = rsvpReducer(initialRsvpState, {
      type: 'HYDRATE_RSVP',
      payload: ['evt-1', 'evt-2'],
    });

    expect(nextState.rsvpedEventIds).toEqual(['evt-1', 'evt-2']);
    expect(nextState.isHydrated).toBe(true);
  });

  it('optimistically adds RSVP state', () => {
    const nextState = rsvpReducer(initialRsvpState, {
      type: 'TOGGLE_RSVP_OPTIMISTIC',
      payload: { eventId: 'evt-1', isRSVPed: true },
    });

    expect(nextState.rsvpedEventIds).toEqual(['evt-1']);
    expect(nextState.togglingEventIds).toEqual(['evt-1']);
    expect(nextState.lastError).toBeNull();
  });

  it('confirms RSVP success and clears toggling state', () => {
    const optimisticState = rsvpReducer(initialRsvpState, {
      type: 'TOGGLE_RSVP_OPTIMISTIC',
      payload: { eventId: 'evt-1', isRSVPed: true },
    });

    const nextState = rsvpReducer(optimisticState, {
      type: 'TOGGLE_RSVP_SUCCESS',
      payload: { eventId: 'evt-1', isRSVPed: true },
    });

    expect(nextState.rsvpedEventIds).toEqual(['evt-1']);
    expect(nextState.togglingEventIds).toEqual([]);
    expect(nextState.lastError).toBeNull();
  });

  it('rolls back RSVP state on error', () => {
    const optimisticState = rsvpReducer(initialRsvpState, {
      type: 'TOGGLE_RSVP_OPTIMISTIC',
      payload: { eventId: 'evt-1', isRSVPed: true },
    });

    const nextState = rsvpReducer(optimisticState, {
      type: 'TOGGLE_RSVP_ERROR',
      payload: {
        eventId: 'evt-1',
        previousIsRSVPed: false,
        error: applicationError,
      },
    });

    expect(nextState.rsvpedEventIds).toEqual([]);
    expect(nextState.togglingEventIds).toEqual([]);
    expect(nextState.lastError).toEqual(applicationError);
  });

  it('clears RSVP errors', () => {
    const erroredState = {
      ...initialRsvpState,
      lastError: applicationError,
    };

    const nextState = rsvpReducer(erroredState, { type: 'CLEAR_RSVP_ERROR' });

    expect(nextState.lastError).toBeNull();
  });
});
