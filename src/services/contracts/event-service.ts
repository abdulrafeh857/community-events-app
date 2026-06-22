import type { Attendee } from '@/models/attendee';
import type { Category } from '@/models/category';
import type { Event } from '@/models/event';
import type { MyEvent } from '@/models/my-event';
import type { RSVP } from '@/models/rsvp';
import type { Coordinates } from '@/models/coordinates';
import type { PaginatedResponse } from '@/types';

import type { CreateEventInput } from './create-event';

/** Query parameters for fetching a paginated event list. */
export type GetEventsParams = {
  page?: number;
  pageSize?: number;
  category?: Category;
  search?: string;
  nearbyOnly?: boolean;
  userLocation?: Coordinates | null;
  radiusKm?: number;
};

/**
 * Event data access contract.
 * Implementations must map API responses to domain models before returning.
 */
export type EventService = {
  getEvents: (params?: GetEventsParams) => Promise<PaginatedResponse<Event>>;
  getEvent: (eventId: string) => Promise<Event>;
  getAttendees: (eventId: string) => Promise<Attendee[]>;
  getMyEvents: () => Promise<MyEvent[]>;
  toggleRSVP: (eventId: string) => Promise<RSVP>;
  createEvent: (input: CreateEventInput) => Promise<Event>;
};
