import type { MyEvent, MyEventRole } from '@/models/my-event';
import type { MyEventApiResponse } from '@/services/api/types';

import { mapEventApiToDomain } from './map-event';
import { mapRsvpApiToDomain } from './map-rsvp';
import type { MapMyEventApiToDomain } from './event.mapper';

function mapMyEventRole(role: string): MyEventRole {
  return role === 'host' ? 'host' : 'attendee';
}

/** Maps a raw API my-events payload to the domain MyEvent model. */
export const mapMyEventApiToDomain: MapMyEventApiToDomain = (
  response: MyEventApiResponse,
): MyEvent => ({
  event: mapEventApiToDomain(response.event),
  role: mapMyEventRole(response.role),
  rsvp: response.rsvp !== null ? mapRsvpApiToDomain(response.rsvp) : null,
});
