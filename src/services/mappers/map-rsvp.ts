import type { RSVP, RsvpStatus } from '@/models/rsvp';
import type { RsvpApiResponse } from '@/services/api/types';

import { parseISODate } from './mapper-utils';
import type { MapRsvpApiToDomain } from './event.mapper';

function mapRsvpStatus(status: string): RsvpStatus {
  return status === 'cancelled' ? 'cancelled' : 'going';
}

/** Maps a raw API RSVP payload to the domain RSVP model. */
export const mapRsvpApiToDomain: MapRsvpApiToDomain = (response: RsvpApiResponse): RSVP => ({
  eventId: response.event_id,
  userId: response.user_id,
  status: mapRsvpStatus(response.status),
  createdAt: parseISODate(response.created_at),
  updatedAt: parseISODate(response.updated_at),
});
