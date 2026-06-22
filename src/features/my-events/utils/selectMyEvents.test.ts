import {
  buildEventCache,
  resolveRsvpedEvents,
  selectPastMyEvents,
  selectUpcomingMyEvents,
} from '@/features/my-events/utils/selectMyEvents';
import { createPastEvent, createUpcomingEvent, mockRSVPIds } from '@/test/mock-data';

const REFERENCE_DATE = new Date('2025-06-01T12:00:00.000Z');

describe('selectMyEvents', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(REFERENCE_DATE);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('resolves RSVP ids against the event cache and ignores missing events', () => {
    const upcoming = createUpcomingEvent('evt-1', REFERENCE_DATE);
    const past = createPastEvent('evt-2', REFERENCE_DATE);
    const cache = buildEventCache(
      { status: 'success', data: [upcoming, past] },
      { status: 'idle' },
    );

    const resolved = resolveRsvpedEvents([...mockRSVPIds], cache);

    expect(resolved.map((event) => event.id)).toEqual(['evt-1', 'evt-2']);
  });

  it('filters upcoming RSVP events by start date', () => {
    const upcoming = createUpcomingEvent('evt-1', REFERENCE_DATE);
    const past = createPastEvent('evt-2', REFERENCE_DATE);
    const cache = buildEventCache(
      { status: 'success', data: [upcoming, past] },
      { status: 'idle' },
    );

    const upcomingEvents = selectUpcomingMyEvents(['evt-1', 'evt-2'], cache);

    expect(upcomingEvents.map((event) => event.id)).toEqual(['evt-1']);
  });

  it('filters past RSVP events by end date', () => {
    const upcoming = createUpcomingEvent('evt-1', REFERENCE_DATE);
    const past = createPastEvent('evt-2', REFERENCE_DATE);
    const cache = buildEventCache(
      { status: 'success', data: [upcoming, past] },
      { status: 'idle' },
    );

    const pastEvents = selectPastMyEvents(['evt-1', 'evt-2'], cache);

    expect(pastEvents.map((event) => event.id)).toEqual(['evt-2']);
  });
});
