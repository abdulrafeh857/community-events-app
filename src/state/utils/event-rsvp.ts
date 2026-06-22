import type { Event } from '@/models/event';

/** Applies RSVP status to a single event, adjusting attendee count. */
export function applyRsvpToEvent(event: Event, isRSVPed: boolean): Event {
  if (event.isRSVPed === isRSVPed) {
    return event;
  }

  const attendeeCountDelta = isRSVPed ? 1 : -1;

  return {
    ...event,
    isRSVPed,
    attendeeCount: Math.max(0, event.attendeeCount + attendeeCountDelta),
  };
}

/** Applies RSVP status to an event within a list. */
export function applyRsvpToEventList(events: Event[], eventId: string, isRSVPed: boolean): Event[] {
  return events.map((event) => (event.id === eventId ? applyRsvpToEvent(event, isRSVPed) : event));
}

/** Returns whether an event id is present in the RSVP set. */
export function isEventRsvped(rsvpedEventIds: string[], eventId: string): boolean {
  return rsvpedEventIds.includes(eventId);
}
