import type { Attendee } from '@/models/attendee';
import type { AttendeeApiResponse } from '@/services/api/types';

import type { MapAttendeeApiToDomain } from './event.mapper';

/** Maps a raw API attendee payload to the domain Attendee model. */
export const mapAttendeeApiToDomain: MapAttendeeApiToDomain = (
  response: AttendeeApiResponse,
): Attendee => ({
  id: response.id,
  name: response.name,
  avatar: response.avatar,
  isCurrentUser: response.is_current_user,
});

/** Maps a list of API attendee payloads to domain Attendee models. */
export function mapAttendeeListApiToDomain(responses: AttendeeApiResponse[]): Attendee[] {
  return responses.map(mapAttendeeApiToDomain);
}
