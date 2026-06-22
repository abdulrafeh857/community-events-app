import { useCallback, useEffect, useMemo } from 'react';

import {
  AppHeader,
  Container,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  Spacer,
} from '@/components';
import { EventHeroImage } from '@/features/event-detail/components/EventHeroImage';
import { AttendeesSection } from '@/features/event-detail/components/AttendeesSection';
import { EventInfoSection } from '@/features/event-detail/components/EventInfoSection';
import { HostSection } from '@/features/event-detail/components/HostSection';
import { RSVPSection } from '@/features/event-detail/components/RSVPSection';
import type { Event } from '@/models/event';
import { goBack } from '@/navigation';
import type { EventRouteParams } from '@/navigation/params';
import { isAsyncError, isAsyncSuccess } from '@/types';
import { useEvents } from '@/state/hooks/useEvents';

type EventDetailScreenProps = {
  params: EventRouteParams;
};

function resolveEvent(
  eventId: string,
  eventsState: ReturnType<typeof useEvents>['eventsState'],
  selectedEventState: ReturnType<typeof useEvents>['selectedEventState'],
): Event | null {
  if (
    selectedEventState.status === 'success' &&
    selectedEventState.data !== null &&
    selectedEventState.data.id === eventId
  ) {
    return selectedEventState.data;
  }

  if (isAsyncSuccess(eventsState)) {
    return eventsState.data.find((item) => item.id === eventId) ?? null;
  }

  return null;
}

function hasCachedEvent(
  eventId: string,
  eventsState: ReturnType<typeof useEvents>['eventsState'],
  selectedEventState: ReturnType<typeof useEvents>['selectedEventState'],
): boolean {
  return resolveEvent(eventId, eventsState, selectedEventState) !== null;
}

export function EventDetailScreen({ params }: EventDetailScreenProps) {
  const eventId = params.id;
  const { eventsState, selectedEventState, attendeesState, fetchEventById, fetchAttendees } =
    useEvents();

  const event = useMemo(
    () => resolveEvent(eventId, eventsState, selectedEventState),
    [eventId, eventsState, selectedEventState],
  );

  useEffect(() => {
    if (hasCachedEvent(eventId, eventsState, selectedEventState)) {
      return;
    }

    void fetchEventById(eventId);
  }, [eventId, eventsState, fetchEventById, selectedEventState]);

  useEffect(() => {
    if (event === null) {
      return;
    }

    void fetchAttendees(eventId);
  }, [event, eventId, fetchAttendees]);

  const handleRetryAttendees = useCallback(() => {
    void fetchAttendees(eventId);
  }, [eventId, fetchAttendees]);

  const handleRetry = useCallback(() => {
    void fetchEventById(eventId);
  }, [eventId, fetchEventById]);

  const isLoading = event === null && selectedEventState.status !== 'error';
  const isNotFound =
    event === null &&
    isAsyncError(selectedEventState) &&
    selectedEventState.error.code === 'NOT_FOUND';
  const isError = event === null && isAsyncError(selectedEventState) && !isNotFound;

  if (isLoading) {
    return (
      <Screen accessibilityLabel="Event detail screen" testID="event-detail-screen">
        <Container>
          <AppHeader onBackPress={goBack} title="Event Details" />
        </Container>
        <LoadingState
          message="Loading event..."
          testID="event-detail-loading"
          variant="fullscreen"
        />
      </Screen>
    );
  }

  if (isNotFound) {
    return (
      <Screen accessibilityLabel="Event detail screen" testID="event-detail-screen">
        <Container>
          <AppHeader onBackPress={goBack} title="Event Details" />
          <EmptyState
            description="This event may have been removed or the link is invalid."
            testID="event-detail-not-found"
            title="Event not found"
          />
        </Container>
      </Screen>
    );
  }

  if (isError) {
    return (
      <Screen accessibilityLabel="Event detail screen" testID="event-detail-screen">
        <Container>
          <AppHeader onBackPress={goBack} title="Event Details" />
          <ErrorState
            message={selectedEventState.error.message}
            onRetry={handleRetry}
            testID="event-detail-error"
            title="Unable to load event"
          />
        </Container>
      </Screen>
    );
  }

  if (event === null) {
    return (
      <Screen accessibilityLabel="Event detail screen" testID="event-detail-screen">
        <Container>
          <AppHeader onBackPress={goBack} title="Event Details" />
          <EmptyState
            description="This event may have been removed or the link is invalid."
            testID="event-detail-not-found"
            title="Event not found"
          />
        </Container>
      </Screen>
    );
  }

  return (
    <Screen
      accessibilityLabel="Event detail screen"
      scrollable
      testID="event-detail-screen"
      withHorizontalPadding={false}
    >
      <Container>
        <AppHeader
          onBackPress={goBack}
          subtitle={event.location.name}
          testID="event-detail-header"
          title={event.title}
        />
      </Container>

      <EventHeroImage coverImage={event.coverImage} title={event.title} />

      <Container>
        <Spacer size="large" />

        <EventInfoSection event={event} />

        <Spacer size="xxl" />

        <RSVPSection eventId={event.id} />

        <Spacer size="xxl" />

        <AttendeesSection
          attendeeCount={event.attendeeCount}
          attendeesState={attendeesState}
          onRetry={handleRetryAttendees}
        />

        <Spacer size="xxl" />

        <HostSection host={event.host} />

        <Spacer size="xxxl" />
      </Container>
    </Screen>
  );
}
