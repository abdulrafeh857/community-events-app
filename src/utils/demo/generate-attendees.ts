import type { Attendee } from '@/models/attendee';
import type { Event } from '@/models/event';

const DEMO_ATTENDEE_NAMES = [
  'Aisha Khan',
  'Omar Hassan',
  'Sara Ali',
  'James Lee',
  'Fatima Noor',
  'Ravi Patel',
  'Emily Chen',
  'Youssef Ibrahim',
  'Nina Santos',
  'Liam Okafor',
  'Maya Singh',
  'Daniel Ross',
] as const;

const MAX_VISIBLE_ATTENDEES = 12;

/** Generates deterministic demo attendees for an event detail avatar list. */
export function generateDemoAttendees(
  event: Event,
  maxVisible = MAX_VISIBLE_ATTENDEES,
): Attendee[] {
  const visibleCount = Math.min(event.attendeeCount, maxVisible);

  return Array.from({ length: visibleCount }, (_, index) => {
    const name = DEMO_ATTENDEE_NAMES[index % DEMO_ATTENDEE_NAMES.length] ?? 'Guest';

    return {
      id: `${event.id}-attendee-${index + 1}`,
      name,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&size=128`,
      isCurrentUser: index === 0 && event.isRSVPed,
    };
  });
}
