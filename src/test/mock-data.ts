import type { Event } from '@/models/event';
import type { Host } from '@/models/host';
import type { RSVP } from '@/models/rsvp';

const BASE_TIMESTAMP = new Date('2025-06-01T12:00:00.000Z');

/** Default mock host aligned with the domain model. */
export const mockHost: Host = {
  id: 'host-1',
  name: 'GDG Dubai',
  avatar: 'https://example.com/avatar.jpg',
  bio: 'Google Developer Group community organizers.',
  organization: 'GDG',
  verified: true,
  socialLinks: [],
};

/** Default mock event aligned with the domain model. */
export const mockEvent: Event = {
  id: 'evt-1',
  title: 'Tech Meetup',
  description: 'Monthly community tech meetup.',
  category: 'tech',
  startDate: new Date('2026-09-15T18:00:00.000Z'),
  endDate: new Date('2026-09-15T21:00:00.000Z'),
  location: {
    name: 'Dubai Internet City',
    address: '123 Innovation Way',
    city: 'Dubai',
    country: 'UAE',
  },
  coverImage: 'https://example.com/image.jpg',
  host: mockHost,
  attendeeCount: 10,
  isRSVPed: false,
  isPast: false,
  coordinates: null,
  createdAt: BASE_TIMESTAMP,
  updatedAt: BASE_TIMESTAMP,
};

/** RSVP event ids used across persistence and selector tests. */
export const mockRSVPIds = ['evt-1', 'evt-2', 'evt-missing'] as const;

/** Creates a host with optional overrides. */
export function createMockHost(overrides: Partial<Host> = {}): Host {
  return {
    ...mockHost,
    ...overrides,
  };
}

/** Creates an event with optional overrides. */
export function createMockEvent(overrides: Partial<Event> = {}): Event {
  const host = overrides.host ?? mockHost;

  return {
    ...mockEvent,
    ...overrides,
    host,
  };
}

/** Creates a past event relative to the provided reference date. */
export function createPastEvent(id: string, referenceDate: Date): Event {
  const startDate = new Date(referenceDate);
  startDate.setDate(startDate.getDate() - 7);

  const endDate = new Date(referenceDate);
  endDate.setDate(endDate.getDate() - 6);

  return createMockEvent({
    id,
    title: `Past Event ${id}`,
    startDate,
    endDate,
    isPast: true,
    host: createMockHost({ id: `host-${id}` }),
  });
}

/** Creates an upcoming event relative to the provided reference date. */
export function createUpcomingEvent(id: string, referenceDate: Date): Event {
  const startDate = new Date(referenceDate);
  startDate.setDate(startDate.getDate() + 7);

  const endDate = new Date(referenceDate);
  endDate.setDate(endDate.getDate() + 8);

  return createMockEvent({
    id,
    title: `Upcoming Event ${id}`,
    startDate,
    endDate,
    isPast: false,
    host: createMockHost({ id: `host-${id}` }),
  });
}

/** Creates a mock RSVP domain object. */
export function createMockRSVP(eventId: string, overrides: Partial<RSVP> = {}): RSVP {
  return {
    eventId,
    userId: 'user-1',
    status: 'going',
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
    ...overrides,
  };
}
