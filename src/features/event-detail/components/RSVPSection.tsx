import { memo, useCallback } from 'react';

import { AppText, PressableCard, Spacer } from '@/components';
import type { EntityId } from '@/types';
import { useRSVP } from '@/state/hooks/useRSVP';

export type RSVPSectionProps = {
  eventId: EntityId;
  disabled?: boolean;
};

function RSVPSectionComponent({ eventId, disabled = false }: RSVPSectionProps) {
  const { isRSVPed, isToggling, toggleRSVP } = useRSVP();
  const hasRsvp = isRSVPed(eventId);
  const toggling = isToggling(eventId);
  const isDisabled = disabled || toggling;

  const handleToggle = useCallback(() => {
    void toggleRSVP(eventId, hasRsvp);
  }, [eventId, hasRsvp, toggleRSVP]);

  const accessibilityLabel = hasRsvp
    ? 'You are going. Tap to cancel RSVP'
    : 'You are not going. Tap to RSVP';

  return (
    <>
      <AppText testID="event-detail-rsvp-label" variant="subtitle">
        Your RSVP
      </AppText>

      <Spacer size="medium" />

      <PressableCard
        accessibilityLabel={accessibilityLabel}
        disabled={isDisabled}
        onPress={handleToggle}
        testID="event-detail-rsvp-button"
      >
        <AppText
          align="center"
          color={hasRsvp ? 'success' : 'primary'}
          testID="event-detail-rsvp-status"
          variant="button"
        >
          {hasRsvp ? 'Going' : 'Not going'}
        </AppText>
      </PressableCard>
    </>
  );
}

export const RSVPSection = memo(RSVPSectionComponent);
