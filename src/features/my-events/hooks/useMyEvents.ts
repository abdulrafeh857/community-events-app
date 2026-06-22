import { useMemo } from 'react';

import {
  buildEventCache,
  selectPastMyEvents,
  selectUpcomingMyEvents,
  type MyEventsTab,
} from '@/features/my-events/utils/selectMyEvents';
import { isAsyncLoading } from '@/types';
import { useEvents } from '@/state/hooks/useEvents';
import { useRSVP } from '@/state/hooks/useRSVP';

/** Derived My Events data from RSVP state and the events cache. */
export function useMyEvents(activeTab: MyEventsTab) {
  const { rsvpedEventIds, isHydrated: isRsvpHydrated } = useRSVP();
  const { eventsState, selectedEventState } = useEvents();

  const eventCache = useMemo(
    () => buildEventCache(eventsState, selectedEventState),
    [eventsState, selectedEventState],
  );

  const upcomingEvents = useMemo(
    () => selectUpcomingMyEvents(rsvpedEventIds, eventCache),
    [eventCache, rsvpedEventIds],
  );

  const pastEvents = useMemo(
    () => selectPastMyEvents(rsvpedEventIds, eventCache),
    [eventCache, rsvpedEventIds],
  );

  const events = useMemo(() => {
    return activeTab === 'upcoming' ? upcomingEvents : pastEvents;
  }, [activeTab, pastEvents, upcomingEvents]);

  const isLoading = !isRsvpHydrated || isAsyncLoading(eventsState);

  return {
    events,
    isLoading,
    isRsvpHydrated,
  };
}
