import { useRsvpActionsContext, useRsvpStateContext } from '@/state/context/RSVPProvider';

/** Access RSVP state and toggle actions with optimistic update support. */
export function useRSVP() {
  const state = useRsvpStateContext();
  const actions = useRsvpActionsContext();

  return {
    rsvpedEventIds: state.rsvpedEventIds,
    togglingEventIds: state.togglingEventIds,
    lastError: state.lastError,
    isHydrated: state.isHydrated,
    toggleRSVP: actions.toggleRSVP,
    clearError: actions.clearError,
    isRSVPed: actions.isRSVPed,
    isToggling: actions.isToggling,
  };
}
