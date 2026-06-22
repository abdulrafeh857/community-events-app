import type { Event } from '@/models/event';
import type { Host } from '@/models/host';
import type { AsyncState } from '@/types';
import { filterPastEvents, filterUpcomingEvents } from '@/features/my-events/utils/selectMyEvents';
import { isPast, isUpcoming } from '@/utils/date';

export type HostStats = {
  total: number;
  upcoming: number;
  past: number;
};

/** Collects all unique events from the list and selected-event caches. */
export function getAllCachedEvents(
  eventsState: AsyncState<Event[]>,
  selectedEventState: AsyncState<Event | null>,
): Event[] {
  const eventsById = new Map<string, Event>();

  if (eventsState.status === 'success' || eventsState.status === 'refreshing') {
    for (const event of eventsState.data) {
      eventsById.set(event.id, event);
    }
  }

  if (selectedEventState.status === 'success' && selectedEventState.data !== null) {
    eventsById.set(selectedEventState.data.id, selectedEventState.data);
  }

  return Array.from(eventsById.values());
}

/** Filters cached events to those hosted by the given host ID. */
export function filterEventsByHostId(events: Event[], hostId: string): Event[] {
  return events.filter((event) => event.host.id === hostId);
}

/** Resolves host profile data from cached events. */
export function resolveHostFromEvents(events: Event[], hostId: string): Host | null {
  const hostEvent = events.find((event) => event.host.id === hostId);

  return hostEvent?.host ?? null;
}

/** Computes host event statistics from a filtered event list. */
export function computeHostStats(events: Event[]): HostStats {
  const upcomingEvents = filterUpcomingEvents(events);
  const pastEvents = filterPastEvents(events);

  return {
    total: events.length,
    upcoming: upcomingEvents.length,
    past: pastEvents.length,
  };
}

function sortUpcomingEvents(events: Event[]): Event[] {
  return [...events].sort((left, right) => left.startDate.getTime() - right.startDate.getTime());
}

function sortPastEvents(events: Event[]): Event[] {
  return [...events].sort((left, right) => right.endDate.getTime() - left.endDate.getTime());
}

/** Sorts host events with upcoming first, then past. */
export function sortHostEvents(events: Event[]): Event[] {
  const upcoming = sortUpcomingEvents(events.filter((event) => isUpcoming(event.startDate)));
  const past = sortPastEvents(events.filter((event) => isPast(event.endDate)));
  const inProgress = events.filter(
    (event) => !isUpcoming(event.startDate) && !isPast(event.endDate),
  );

  return [...upcoming, ...inProgress, ...past];
}

/** Selects host profile data and hosted events from the event cache. */
export function selectHostProfile(
  hostId: string,
  eventsState: AsyncState<Event[]>,
  selectedEventState: AsyncState<Event | null>,
): {
  host: Host | null;
  hostEvents: Event[];
  stats: HostStats;
} {
  const cachedEvents = getAllCachedEvents(eventsState, selectedEventState);
  const hostEvents = sortHostEvents(filterEventsByHostId(cachedEvents, hostId));
  const host = resolveHostFromEvents(hostEvents, hostId);
  const stats = computeHostStats(hostEvents);

  return { host, hostEvents, stats };
}
