import { API_CONFIG } from '@/config/api';
import type { Event } from '@/models/event';
import type { MyEvent } from '@/models/my-event';
import type { RSVP } from '@/models/rsvp';
import { createApplicationError } from '@/network/error-handler';
import type { DemoEventApiResponse } from '@/services/api/demo-types';
import type { CreateEventInput } from '@/services/contracts/create-event';
import type { GetEventsParams } from '@/services/contracts/event-service';
import { mapDemoEventListApiToDomain } from '@/services/mappers/map-demo-event';
import { loadRsvpedEventIds } from '@/state/utils/persistence';
import type { PaginatedResponse } from '@/types';
import { generateDemoAttendees } from '@/utils/demo/generate-attendees';
import { isWithinRadiusKm } from '@/utils/geo/distance';

import sampleEvents from '../../sample.json';

import type { EventRepository } from './event.repository';

let cachedEvents: Event[] | null = null;

async function fetchDemoEventPayloads(): Promise<DemoEventApiResponse[]> {
  try {
    const response = await fetch(API_CONFIG.demoEventsUrl, {
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`Demo API responded with status ${response.status}`);
    }

    const data: unknown = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Demo API response is not an array');
    }

    return data as DemoEventApiResponse[];
  } catch {
    return sampleEvents as DemoEventApiResponse[];
  }
}

async function loadDemoEvents(): Promise<Event[]> {
  if (cachedEvents !== null) {
    return cachedEvents;
  }

  const payloads = await fetchDemoEventPayloads();
  cachedEvents = mapDemoEventListApiToDomain(payloads);
  return cachedEvents;
}

function filterEvents(events: Event[], params?: GetEventsParams): Event[] {
  let filtered = events;

  if (params?.category !== undefined) {
    filtered = filtered.filter((event) => event.category === params.category);
  }

  if (
    params?.nearbyOnly === true &&
    params.userLocation !== undefined &&
    params.userLocation !== null
  ) {
    const radiusKm = params.radiusKm ?? API_CONFIG.nearbyRadiusKm;

    filtered = filtered.filter((event) => {
      if (event.coordinates === null) {
        return false;
      }

      return isWithinRadiusKm(params.userLocation!, event.coordinates, radiusKm);
    });
  }

  return filtered;
}

function toPaginatedResponse(events: Event[], params?: GetEventsParams): PaginatedResponse<Event> {
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? API_CONFIG.defaultPageSize;
  const startIndex = (page - 1) * pageSize;
  const items = events.slice(startIndex, startIndex + pageSize);
  const totalItems = events.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  return {
    items,
    page,
    pageSize,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
  };
}

function createEventFromInput(input: CreateEventInput): Event {
  const timestamp = new Date();
  const endDate = new Date(input.startDate.getTime() + 3 * 60 * 60 * 1000);
  const hostId = `host-${input.hostName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const eventId = `evt-${Date.now()}`;

  return {
    id: eventId,
    title: input.title,
    description: input.description,
    category: input.category,
    startDate: input.startDate,
    endDate,
    location: {
      name: input.location,
      address: input.location,
      city: 'Dubai',
      country: 'UAE',
    },
    coverImage: input.coverImageUri,
    host: {
      id: hostId,
      name: input.hostName,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(input.hostName)}&background=random`,
      bio: `${input.hostName} organizes community events.`,
      organization: input.hostName,
      verified: false,
      socialLinks: [],
    },
    attendeeCount: 1,
    isRSVPed: false,
    isPast: false,
    coordinates: input.coordinates ?? null,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

/** Creates a repository backed by the interview mock API with local sample.json fallback. */
export function createDemoEventRepository(): EventRepository {
  return {
    async getEvents(params) {
      const events = await loadDemoEvents();
      const filtered = filterEvents(events, params);
      return toPaginatedResponse(filtered, params);
    },

    async getEventById(eventId) {
      const events = await loadDemoEvents();
      const event = events.find((item) => item.id === eventId);

      if (event === undefined) {
        throw createApplicationError({
          code: 'NOT_FOUND',
          message: `Event not found: ${eventId}`,
          status: 404,
          retryable: false,
        });
      }

      return event;
    },

    async getAttendees(eventId) {
      const event = await this.getEventById(eventId);
      return generateDemoAttendees(event);
    },

    async getMyEvents(): Promise<MyEvent[]> {
      return [];
    },

    async toggleRSVP(eventId): Promise<RSVP> {
      const persistedIds = await loadRsvpedEventIds();
      const wasRsvped = persistedIds.includes(eventId);
      const nextIsGoing = !wasRsvped;
      const timestamp = new Date();

      return {
        eventId,
        userId: 'demo-user',
        status: nextIsGoing ? 'going' : 'cancelled',
        createdAt: timestamp,
        updatedAt: timestamp,
      };
    },

    async createEvent(input) {
      const event = createEventFromInput(input);
      const events = await loadDemoEvents();
      cachedEvents = [event, ...events];
      return event;
    },
  };
}

/** Clears the in-memory demo event cache (useful for tests). */
export function clearDemoEventsCache(): void {
  cachedEvents = null;
}
