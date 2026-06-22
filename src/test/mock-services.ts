import type { EventService } from '@/services/contracts/event-service';
import { createMockEvent, createMockRSVP } from '@/test/mock-data';

/** Creates a fresh mocked EventService for isolated tests. */
export function createMockEventService(): jest.Mocked<EventService> {
  return {
    getEvents: jest.fn().mockResolvedValue({
      items: [createMockEvent()],
      page: 1,
      pageSize: 20,
      totalItems: 1,
      totalPages: 1,
      hasNextPage: false,
    }),
    getEvent: jest.fn().mockResolvedValue(createMockEvent()),
    getAttendees: jest.fn().mockResolvedValue([]),
    getMyEvents: jest.fn().mockResolvedValue([]),
    toggleRSVP: jest.fn().mockResolvedValue(createMockRSVP('evt-1')),
    createEvent: jest.fn().mockResolvedValue(createMockEvent()),
  };
}

/** Shared mock EventService instance for provider-based tests. */
export const mockEventService = createMockEventService();
