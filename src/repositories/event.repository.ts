import { API_CONFIG } from '@/config/api';
import { ENDPOINTS } from '@/api/endpoints';
import type { ApiClient } from '@/api/client';
import type { Attendee } from '@/models/attendee';
import type { Event } from '@/models/event';
import type { MyEvent } from '@/models/my-event';
import type { RSVP } from '@/models/rsvp';
import type { CreateEventInput } from '@/services/contracts/create-event';
import type { GetEventsParams } from '@/services/contracts/event-service';
import type {
  AttendeeApiResponse,
  EventApiResponse,
  MyEventApiResponse,
  RsvpApiResponse,
} from '@/services/api/types';
import {
  mapAttendeeListApiToDomain,
  mapEventApiToDomain,
  mapEventListApiToDomain,
  mapMyEventApiToDomain,
  mapRsvpApiToDomain,
} from '@/services/mappers';
import type { APIResponse, PaginatedResponse } from '@/types';
import { unwrapApiResponse } from '@/network/response-handler';

/** Contract for event data access. Returns only domain models. */
export type EventRepository = {
  getEvents: (params?: GetEventsParams) => Promise<PaginatedResponse<Event>>;
  getEventById: (eventId: string) => Promise<Event>;
  getAttendees: (eventId: string) => Promise<Attendee[]>;
  getMyEvents: () => Promise<MyEvent[]>;
  toggleRSVP: (eventId: string) => Promise<RSVP>;
  createEvent: (input: CreateEventInput) => Promise<Event>;
};

type RsvpToggleRequest = {
  event_id: string;
};

/** Creates an event repository backed by the HTTP API client. */
export function createEventRepository(client: ApiClient): EventRepository {
  return {
    async getEvents(params) {
      const response = await client.get<APIResponse<PaginatedResponse<EventApiResponse>>>(
        ENDPOINTS.events,
        {
          page: params?.page,
          page_size: params?.pageSize ?? API_CONFIG.defaultPageSize,
          category: params?.category,
          search: params?.search,
        },
      );

      const paginated = unwrapApiResponse(response);

      return {
        ...paginated,
        items: mapEventListApiToDomain(paginated.items),
      };
    },

    async getEventById(eventId) {
      const response = await client.get<APIResponse<EventApiResponse>>(
        ENDPOINTS.eventById(eventId),
      );
      return mapEventApiToDomain(unwrapApiResponse(response));
    },

    async getAttendees(eventId) {
      const response = await client.get<APIResponse<AttendeeApiResponse[]>>(
        API_CONFIG.endpoints.attendees(eventId),
      );
      return mapAttendeeListApiToDomain(unwrapApiResponse(response));
    },

    async getMyEvents() {
      const response = await client.get<APIResponse<MyEventApiResponse[]>>(ENDPOINTS.myEvents);
      return unwrapApiResponse(response).map(mapMyEventApiToDomain);
    },

    async toggleRSVP(eventId) {
      const body: RsvpToggleRequest = { event_id: eventId };
      const response = await client.post<APIResponse<RsvpApiResponse>>(ENDPOINTS.rsvpToggle, body);
      return mapRsvpApiToDomain(unwrapApiResponse(response));
    },

    async createEvent(input) {
      const response = await client.post<APIResponse<EventApiResponse>>(ENDPOINTS.events, input);
      return mapEventApiToDomain(unwrapApiResponse(response));
    },
  };
}
