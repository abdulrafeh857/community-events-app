import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Badge, Spacer } from '@/components';
import type { Event } from '@/models/event';
import { CATEGORY_METADATA } from '@/models/category';
import { CATEGORY_BADGE_VARIANTS } from '@/features/discover/components/categoryBadge';
import { spacing } from '@/theme';
import { formatDateTime } from '@/utils';

export type EventInfoSectionProps = {
  event: Event;
};

function EventInfoSectionComponent({ event }: EventInfoSectionProps) {
  const category = CATEGORY_METADATA[event.category];
  const formattedDate = formatDateTime(event.startDate);
  const locationLabel = event.location.name;

  return (
    <View style={styles.container} testID="event-detail-info">
      <Badge
        label={category.label}
        testID="event-detail-category"
        variant={CATEGORY_BADGE_VARIANTS[event.category]}
      />

      <Spacer size="medium" />

      <AppText testID="event-detail-title" variant="heading">
        {event.title}
      </AppText>

      <Spacer size="small" />

      <AppText color="textSecondary" testID="event-detail-date" variant="body">
        {formattedDate}
      </AppText>

      <Spacer size="extraSmall" />

      <AppText color="textSecondary" testID="event-detail-location" variant="body">
        {locationLabel}
      </AppText>

      {event.description.length > 0 ? (
        <>
          <Spacer size="large" />
          <AppText testID="event-detail-description" variant="body">
            {event.description}
          </AppText>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.extraSmall,
  },
});

export const EventInfoSection = memo(EventInfoSectionComponent);
