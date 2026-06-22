import { useEventActionsContext, useEventsStateContext } from '@/state/context/EventProvider';

/** Access selected event state and detail actions. */
export function useEvent() {
  const state = useEventsStateContext();
  const actions = useEventActionsContext();

  return {
    selectedEventState: state.selectedEvent,
    selectEvent: actions.selectEvent,
    fetchEventById: actions.fetchEventById,
  };
}
