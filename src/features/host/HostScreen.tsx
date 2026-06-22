import { useCallback } from 'react';

import { AppHeader, EmptyState, ErrorState, LoadingState, Screen } from '@/components';
import { HostEventsList } from '@/features/host/components/HostEventsList';
import { useHostProfile } from '@/features/host/hooks/useHostProfile';
import { goBack } from '@/navigation';
import type { HostRouteParams } from '@/navigation/params';

type HostScreenProps = {
  params: HostRouteParams;
};

export function HostScreen({ params }: HostScreenProps) {
  const hostId = params.id;
  const { host, hostEvents, stats, isLoading, isError, isHostNotFound, error, fetchEvents } =
    useHostProfile(hostId);

  const handleRetry = useCallback(() => {
    void fetchEvents();
  }, [fetchEvents]);

  if (isLoading) {
    return (
      <Screen accessibilityLabel="Host profile screen" testID="host-screen">
        <AppHeader onBackPress={goBack} title="Host Profile" />
        <LoadingState
          message="Loading host profile..."
          testID="host-loading"
          variant="fullscreen"
        />
      </Screen>
    );
  }

  if (isError && error !== null) {
    return (
      <Screen accessibilityLabel="Host profile screen" testID="host-screen">
        <AppHeader onBackPress={goBack} title="Host Profile" />
        <ErrorState
          message={error.message}
          onRetry={handleRetry}
          testID="host-error"
          title="Unable to load host profile"
        />
      </Screen>
    );
  }

  if (isHostNotFound || host === null) {
    return (
      <Screen accessibilityLabel="Host profile screen" testID="host-screen">
        <AppHeader onBackPress={goBack} title="Host Profile" />
        <EmptyState
          description="This host could not be found in the current event catalog."
          testID="host-not-found"
          title="Host not found"
        />
      </Screen>
    );
  }

  return (
    <Screen accessibilityLabel="Host profile screen" testID="host-screen">
      <HostEventsList events={hostEvents} host={host} stats={stats} />
    </Screen>
  );
}
