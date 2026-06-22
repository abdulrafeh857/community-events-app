import type { CreateEventInput } from '@/services/contracts/create-event';
import type { EventService } from '@/services/contracts/event-service';
import type { EventRepository } from '@/repositories/event.repository';

type EventServiceDependencies = {
  eventRepository: EventRepository;
};

/** Creates an EventService implementation that delegates to the event repository. */
export function createEventService({ eventRepository }: EventServiceDependencies): EventService {
  return {
    getEvents: (params) => eventRepository.getEvents(params),
    getEvent: (eventId) => eventRepository.getEventById(eventId),
    getAttendees: (eventId) => eventRepository.getAttendees(eventId),
    getMyEvents: () => eventRepository.getMyEvents(),
    toggleRSVP: (eventId) => eventRepository.toggleRSVP(eventId),
    createEvent: (input: CreateEventInput) => eventRepository.createEvent(input),
  };
}
