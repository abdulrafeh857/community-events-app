import type { EntityId } from '@/types';

/** RSVP commitment status for an event. */
export type RsvpStatus = 'going' | 'cancelled';

/** User RSVP record for a specific event. */
export type RSVP = {
  eventId: EntityId;
  userId: EntityId;
  status: RsvpStatus;
  createdAt: Date;
  updatedAt: Date;
};
