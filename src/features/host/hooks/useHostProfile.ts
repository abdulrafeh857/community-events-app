import { useEffect, useMemo } from 'react';

import { selectHostProfile } from '@/features/host/utils/selectHostProfile';
import { isAsyncError, isAsyncLoading } from '@/types';
import { useEvents } from '@/state/hooks/useEvents';

/** Derived host profile data from the events cache. */
export function useHostProfile(hostId: string) {
  const { eventsState, selectedEventState, fetchEvents } = useEvents();

  useEffect(() => {
    if (eventsState.status === 'idle') {
      void fetchEvents();
    }
  }, [eventsState.status, fetchEvents]);

  const { host, hostEvents, stats } = useMemo(
    () => selectHostProfile(hostId, eventsState, selectedEventState),
    [eventsState, hostId, selectedEventState],
  );

  const isLoading =
    eventsState.status === 'idle' ||
    isAsyncLoading(eventsState) ||
    (eventsState.status === 'refreshing' && host === null);
  const isError = isAsyncError(eventsState);
  const isHostNotFound = !isLoading && !isError && host === null;

  return {
    host,
    hostEvents,
    stats,
    isLoading,
    isError,
    isHostNotFound,
    fetchEvents,
    error: isError ? eventsState.error : null,
  };
}
