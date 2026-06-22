import { memo, useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppImage, AppIcon, AppText, Badge, IconButton, PressableCard, Spacer } from '@/components';
import type { Event } from '@/models/event';
import { CATEGORY_METADATA } from '@/models/category';
import { navigateToEvent } from '@/navigation';
import { formatDateTime } from '@/utils';
import { isAsyncSuccess } from '@/types';
import { useEvents } from '@/state/hooks/useEvents';
import { useRSVP } from '@/state/hooks/useRSVP';

import { CATEGORY_BADGE_VARIANTS } from './categoryBadge';

export type EventCardProps = {
  event: Event;
};

function EventCardComponent({ event }: EventCardProps) {
  const { eventsState } = useEvents();
  const { isRSVPed, isToggling, toggleRSVP } = useRSVP();

  const cachedEvent = isAsyncSuccess(eventsState)
    ? eventsState.data.find((item) => item.id === event.id)
    : undefined;
  const displayEvent = cachedEvent ?? event;

  const category = CATEGORY_METADATA[displayEvent.category];
  const hasRsvp = isRSVPed(displayEvent.id);
  const toggling = isToggling(displayEvent.id);
  const attendeeCount =
    displayEvent.isRSVPed === hasRsvp
      ? displayEvent.attendeeCount
      : Math.max(0, displayEvent.attendeeCount + (hasRsvp ? 1 : -1));

  const handlePress = useCallback(() => {
    navigateToEvent(displayEvent.id);
  }, [displayEvent.id]);

  const handleRsvpPress = useCallback(() => {
    void toggleRSVP(displayEvent.id, hasRsvp);
  }, [displayEvent.id, hasRsvp, toggleRSVP]);

  const accessibilityLabel = `${displayEvent.title}, ${formatDateTime(displayEvent.startDate)}, ${displayEvent.location.name}, ${attendeeCount} attending`;

  return (
    <PressableCard style={styles.card} testID={`event-card-${displayEvent.id}`}>
      <Pressable
        accessibilityLabel={`${displayEvent.title} cover image`}
        accessibilityRole="button"
        onPress={handlePress}
        testID={`event-card-image-pressable-${displayEvent.id}`}
      >
        <AppImage
          accessibilityLabel={`${displayEvent.title} cover image`}
          aspectRatio={16 / 9}
          source={{ uri: displayEvent.coverImage }}
          testID={`event-card-image-${displayEvent.id}`}
        />
      </Pressable>

      <Spacer size="medium" />

      <View style={styles.metaRow}>
        <Badge
          label={category.label}
          testID={`event-card-category-${displayEvent.id}`}
          variant={CATEGORY_BADGE_VARIANTS[displayEvent.category]}
        />

        <IconButton
          accessibilityLabel={hasRsvp ? 'Cancel RSVP' : 'RSVP to event'}
          disabled={toggling}
          icon={
            <AppIcon
              color={hasRsvp ? 'success' : 'primary'}
              name={hasRsvp ? 'checkmark' : 'add'}
              size="small"
            />
          }
          onPress={handleRsvpPress}
          size="small"
          testID={`event-card-rsvp-${displayEvent.id}`}
        />
      </View>

      <Spacer size="small" />

      <Pressable
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="button"
        onPress={handlePress}
        testID={`event-card-body-${displayEvent.id}`}
      >
        <AppText numberOfLines={2} variant="subtitle">
          {displayEvent.title}
        </AppText>

        <Spacer size="extraSmall" />

        <AppText color="textSecondary" numberOfLines={1} variant="bodySmall">
          {formatDateTime(displayEvent.startDate)}
        </AppText>

        <AppText color="textSecondary" numberOfLines={1} variant="bodySmall">
          {displayEvent.location.name}
        </AppText>

        <Spacer size="extraSmall" />

        <AppText color="textSecondary" variant="caption">
          {attendeeCount} attending
        </AppText>
      </Pressable>
    </PressableCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
  },
  metaRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export const EventCard = memo(EventCardComponent);
