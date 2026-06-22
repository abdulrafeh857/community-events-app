import {
  computeHostStats,
  filterEventsByHostId,
  resolveHostFromEvents,
  selectHostProfile,
} from '@/features/host/utils/selectHostProfile';
import {
  createMockEvent,
  createMockHost,
  createPastEvent,
  createUpcomingEvent,
} from '@/test/mock-data';

const REFERENCE_DATE = new Date('2025-06-01T12:00:00.000Z');
const HOST_ID = 'host-1';

describe('selectHostProfile', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(REFERENCE_DATE);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('derives host profile data from cached events', () => {
    const host = createMockHost({ id: HOST_ID });
    const upcoming = { ...createUpcomingEvent('evt-upcoming', REFERENCE_DATE), host };
    const past = { ...createPastEvent('evt-past', REFERENCE_DATE), host };

    const result = selectHostProfile(
      HOST_ID,
      { status: 'success', data: [upcoming, past] },
      { status: 'idle' },
    );

    expect(result.host).toEqual(host);
    expect(result.hostEvents.map((event) => event.id)).toEqual(['evt-upcoming', 'evt-past']);
    expect(result.stats).toEqual({
      total: 2,
      upcoming: 1,
      past: 1,
    });
  });

  it('returns null when host is not present in the cache', () => {
    const result = selectHostProfile(
      'missing-host',
      { status: 'success', data: [createMockEvent()] },
      { status: 'idle' },
    );

    expect(result.host).toBeNull();
    expect(result.hostEvents).toEqual([]);
    expect(result.stats).toEqual({
      total: 0,
      upcoming: 0,
      past: 0,
    });
  });

  it('filters events by host id and computes stats in isolation', () => {
    const host = createMockHost({ id: HOST_ID });
    const hosted = createMockEvent({ id: 'evt-hosted', host });
    const otherHostEvent = createMockEvent({
      id: 'evt-other',
      host: createMockHost({ id: 'host-2', name: 'Other Host' }),
    });

    const hostEvents = filterEventsByHostId([hosted, otherHostEvent], HOST_ID);

    expect(resolveHostFromEvents(hostEvents, HOST_ID)).toEqual(host);
    expect(computeHostStats(hostEvents)).toEqual({
      total: 1,
      upcoming: 1,
      past: 0,
    });
  });
});
