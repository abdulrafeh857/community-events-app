import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Avatar, AppText, LoadingState, Spacer } from '@/components';
import type { Attendee } from '@/models/attendee';
import { colors, radius, spacing } from '@/theme';
import type { AsyncState } from '@/types';
import { isAsyncError, isAsyncLoading, isAsyncSuccess } from '@/types';

export type AttendeesSectionProps = {
  attendeeCount: number;
  attendeesState: AsyncState<Attendee[]>;
  onRetry?: () => void;
};

const MAX_VISIBLE_AVATARS = 8;
const AVATAR_OVERLAP = spacing.large;

function AttendeesSectionComponent({
  attendeeCount,
  attendeesState,
  onRetry,
}: AttendeesSectionProps) {
  const remainingCount = Math.max(0, attendeeCount - MAX_VISIBLE_AVATARS);

  if (isAsyncLoading(attendeesState)) {
    return (
      <View testID="event-detail-attendees-section">
        <AppText variant="subtitle">Attendees</AppText>
        <Spacer size="small" />
        <LoadingState message="Loading attendees..." testID="event-detail-attendees-loading" />
      </View>
    );
  }

  if (isAsyncError(attendeesState)) {
    return (
      <View testID="event-detail-attendees-section">
        <AppText variant="subtitle">Attendees</AppText>
        <Spacer size="small" />
        <AppText color="error" variant="bodySmall">
          {attendeesState.error.message}
        </AppText>
        {onRetry !== undefined ? (
          <>
            <Spacer size="small" />
            <AppText
              accessibilityRole="button"
              color="primary"
              onPress={onRetry}
              testID="event-detail-attendees-retry"
              variant="label"
            >
              Retry
            </AppText>
          </>
        ) : null}
      </View>
    );
  }

  if (!isAsyncSuccess(attendeesState) || attendeesState.data.length === 0) {
    return null;
  }

  const visibleAttendees = attendeesState.data.slice(0, MAX_VISIBLE_AVATARS);

  return (
    <View testID="event-detail-attendees-section">
      <AppText testID="event-detail-attendees-title" variant="subtitle">
        Attendees
      </AppText>

      <Spacer size="small" />

      <AppText color="textSecondary" testID="event-detail-attendees-count" variant="bodySmall">
        {attendeeCount} attending
      </AppText>

      <Spacer size="medium" />

      <View accessibilityLabel="Attendee avatars" style={styles.avatarRow}>
        {visibleAttendees.map((attendee: Attendee, index) => (
          <View
            key={attendee.id}
            style={[styles.avatarWrapper, index > 0 && { marginLeft: -AVATAR_OVERLAP }]}
          >
            <Avatar
              accessibilityLabel={`${attendee.name}${attendee.isCurrentUser ? ', you' : ''}`}
              imageSource={{ uri: attendee.avatar }}
              initials={attendee.name}
              size="small"
              testID={`event-detail-attendee-${attendee.id}`}
            />
          </View>
        ))}

        {remainingCount > 0 ? (
          <View
            style={[styles.avatarWrapper, styles.overflowBadge, { marginLeft: -AVATAR_OVERLAP }]}
          >
            <AppText color="primary" variant="caption">
              +{remainingCount}
            </AppText>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  avatarRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  avatarWrapper: {
    borderColor: colors.surface,
    borderRadius: radius.round,
    borderWidth: 2,
  },
  overflowBadge: {
    alignItems: 'center',
    backgroundColor: colors.divider,
    borderRadius: radius.round,
    height: spacing.xxxl,
    justifyContent: 'center',
    width: spacing.xxxl,
  },
});

export const AttendeesSection = memo(AttendeesSectionComponent);
