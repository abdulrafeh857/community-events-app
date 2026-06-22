import { apiClient } from '@/api/client';
import { createDemoEventRepository } from '@/repositories/demo-events.repository';
import { createHostRepository } from '@/repositories/host.repository';
import { createEventService } from '@/services/event.service';

/** Default event repository wired to the interview mock API / sample.json. */
export const eventRepository = createDemoEventRepository();

/** Default host repository wired to the shared API client. */
export const hostRepository = createHostRepository(apiClient);

/** Default event service wired to the default event repository. */
export const eventService = createEventService({ eventRepository });
