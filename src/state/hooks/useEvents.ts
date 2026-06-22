import { useEventActionsContext, useEventsStateContext } from '@/state/context/EventProvider';

/** Access event list state and data-fetching actions. */
export function useEvents() {
  const state = useEventsStateContext();
  const actions = useEventActionsContext();

  return {
    eventsState: state.list,
    selectedEventState: state.selectedEvent,
    attendeesState: state.attendees,
    pagination: state.pagination,
    fetchEvents: actions.fetchEvents,
    refreshEvents: actions.refreshEvents,
    fetchEventById: actions.fetchEventById,
    fetchAttendees: actions.fetchAttendees,
    createEvent: actions.createEvent,
  };
}
