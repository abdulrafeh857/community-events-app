import type { Event } from '@/models/event';
import { isPast, isUpcoming } from '@/utils/date/compare';

import { isValidCategory } from './category';

/** Returns true when the value structurally matches the Event domain model. */
export function isValidEvent(value: unknown): value is Event {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.category === 'string' &&
    isValidCategory(candidate.category) &&
    candidate.startDate instanceof Date &&
    candidate.endDate instanceof Date &&
    typeof candidate.location === 'object' &&
    candidate.location !== null &&
    typeof candidate.coverImage === 'string' &&
    typeof candidate.host === 'object' &&
    candidate.host !== null &&
    typeof candidate.attendeeCount === 'number' &&
    typeof candidate.isRSVPed === 'boolean' &&
    typeof candidate.isPast === 'boolean' &&
    (candidate.coordinates === null || typeof candidate.coordinates === 'object') &&
    candidate.createdAt instanceof Date &&
    candidate.updatedAt instanceof Date
  );
}

/** Returns true when the event end date is in the past. */
export function isPastEvent(event: Event): boolean {
  return isPast(event.endDate);
}

/** Returns true when the event start date is in the future. */
export function isFutureEvent(event: Event): boolean {
  return isUpcoming(event.startDate);
}
