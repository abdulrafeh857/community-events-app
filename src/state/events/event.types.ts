import type { Attendee } from '@/models/attendee';
import type { Event } from '@/models/event';
import type { AsyncState } from '@/types';

export type EventPagination = {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
};

/** Event list and detail state managed as async state machines. */
export type EventsState = {
  list: AsyncState<Event[]>;
  selectedEvent: AsyncState<Event | null>;
  attendees: AsyncState<Attendee[]>;
  pagination: EventPagination | null;
};

export const initialEventsState: EventsState = {
  list: { status: 'idle' },
  selectedEvent: { status: 'idle' },
  attendees: { status: 'idle' },
  pagination: null,
};

export type FetchEventsSuccessPayload = {
  events: Event[];
  pagination: EventPagination;
};

export type UpdateEventRsvpPayload = {
  eventId: string;
  isRSVPed: boolean;
};
