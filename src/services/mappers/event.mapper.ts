import type { Attendee } from '@/models/attendee';
import type { Event } from '@/models/event';
import type { Host } from '@/models/host';
import type { MyEvent } from '@/models/my-event';
import type { RSVP } from '@/models/rsvp';

import type {
  AttendeeApiResponse,
  EventApiResponse,
  HostApiResponse,
  MyEventApiResponse,
  RsvpApiResponse,
} from '../api/types';

/** Maps a raw API event payload to the domain Event model. Implementation pending API finalization. */
export type MapEventApiToDomain = (response: EventApiResponse) => Event;

/** Maps a raw API host payload to the domain Host model. Implementation pending API finalization. */
export type MapHostApiToDomain = (response: HostApiResponse) => Host;

/** Maps a raw API attendee payload to the domain Attendee model. Implementation pending API finalization. */
export type MapAttendeeApiToDomain = (response: AttendeeApiResponse) => Attendee;

/** Maps a raw API RSVP payload to the domain RSVP model. Implementation pending API finalization. */
export type MapRsvpApiToDomain = (response: RsvpApiResponse) => RSVP;

/** Maps a raw API my-events payload to the domain MyEvent model. Implementation pending API finalization. */
export type MapMyEventApiToDomain = (response: MyEventApiResponse) => MyEvent;

/** Maps a paginated list of API events to domain events. Implementation pending API finalization. */
export type MapEventListApiToDomain = (responses: EventApiResponse[]) => Event[];
