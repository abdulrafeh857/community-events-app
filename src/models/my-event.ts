import type { Event } from './event';
import type { RSVP } from './rsvp';

/** The user's relationship to an event in their personal list. */
export type MyEventRole = 'attendee' | 'host';

/** Event enriched with the current user's relationship and RSVP state. */
export type MyEvent = {
  event: Event;
  role: MyEventRole;
  rsvp: RSVP | null;
};
