import type { Event } from '@/models/event';
import type { AsyncState } from '@/types';
import { isPast, isUpcoming } from '@/utils/date';

export type MyEventsTab = 'upcoming' | 'past';

/** Builds a lookup map from the events list and selected event detail cache. */
export function buildEventCache(
  eventsState: AsyncState<Event[]>,
  selectedEventState: AsyncState<Event | null>,
): Map<string, Event> {
  const cache = new Map<string, Event>();

  if (eventsState.status === 'success' || eventsState.status === 'refreshing') {
    for (const event of eventsState.data) {
      cache.set(event.id, event);
    }
  }

  if (selectedEventState.status === 'success' && selectedEventState.data !== null) {
    cache.set(selectedEventState.data.id, selectedEventState.data);
  }

  return cache;
}

/** Resolves RSVP IDs to cached events, ignoring missing or deleted entries. */
export function resolveRsvpedEvents(
  rsvpedEventIds: string[],
  eventCache: Map<string, Event>,
): Event[] {
  const events: Event[] = [];

  for (const eventId of rsvpedEventIds) {
    const event = eventCache.get(eventId);

    if (event !== undefined) {
      events.push(event);
    }
  }

  return events;
}

/** Filters events with a start date after the current moment. */
export function filterUpcomingEvents(events: Event[]): Event[] {
  return events.filter((event) => isUpcoming(event.startDate));
}

/** Filters events with an end date before the current moment. */
export function filterPastEvents(events: Event[]): Event[] {
  return events.filter((event) => isPast(event.endDate));
}

function sortUpcomingEvents(events: Event[]): Event[] {
  return [...events].sort((left, right) => left.startDate.getTime() - right.startDate.getTime());
}

function sortPastEvents(events: Event[]): Event[] {
  return [...events].sort((left, right) => right.endDate.getTime() - left.endDate.getTime());
}

/** Returns RSVP-backed events filtered and sorted for the upcoming tab. */
export function selectUpcomingMyEvents(
  rsvpedEventIds: string[],
  eventCache: Map<string, Event>,
): Event[] {
  const rsvpedEvents = resolveRsvpedEvents(rsvpedEventIds, eventCache);
  return sortUpcomingEvents(filterUpcomingEvents(rsvpedEvents));
}

/** Returns RSVP-backed events filtered and sorted for the past tab. */
export function selectPastMyEvents(
  rsvpedEventIds: string[],
  eventCache: Map<string, Event>,
): Event[] {
  const rsvpedEvents = resolveRsvpedEvents(rsvpedEventIds, eventCache);
  return sortPastEvents(filterPastEvents(rsvpedEvents));
}

/** Selects the event list for the active My Events tab. */
export function selectMyEventsForTab(
  tab: MyEventsTab,
  rsvpedEventIds: string[],
  eventCache: Map<string, Event>,
): Event[] {
  return tab === 'upcoming'
    ? selectUpcomingMyEvents(rsvpedEventIds, eventCache)
    : selectPastMyEvents(rsvpedEventIds, eventCache);
}
