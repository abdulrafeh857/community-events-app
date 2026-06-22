import { memo, useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Avatar, PressableCard, Spacer } from '@/components';
import type { Host } from '@/models/host';
import { navigateToHost } from '@/navigation';
import { spacing } from '@/theme';

export type HostSectionProps = {
  host: Host;
};

function getHostInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function HostSectionComponent({ host }: HostSectionProps) {
  const initials = useMemo(() => getHostInitials(host.name), [host.name]);
  const hasAvatar = host.avatar.length > 0;
  const hasBio = host.bio.length > 0;
  const hasOrganization = host.organization.length > 0;

  const handlePress = useCallback(() => {
    navigateToHost(host.id);
  }, [host.id]);

  const accessibilityLabel = `View host profile for ${host.name}`;

  return (
    <>
      <AppText testID="event-detail-host-label" variant="subtitle">
        Hosted by
      </AppText>

      <Spacer size="medium" />

      <PressableCard
        accessibilityLabel={accessibilityLabel}
        onPress={handlePress}
        testID="event-detail-host-card"
      >
        <View style={styles.hostRow}>
          <Avatar
            accessibilityLabel={`${host.name} avatar`}
            imageSource={hasAvatar ? { uri: host.avatar } : undefined}
            initials={initials}
            size="medium"
            testID="event-detail-host-avatar"
          />

          <View style={styles.hostInfo}>
            <AppText testID="event-detail-host-name" variant="subtitle">
              {host.name}
            </AppText>

            {hasOrganization ? (
              <AppText
                color="textSecondary"
                testID="event-detail-host-organization"
                variant="bodySmall"
              >
                {host.organization}
              </AppText>
            ) : null}
          </View>
        </View>

        {hasBio ? (
          <>
            <Spacer size="medium" />
            <AppText color="textSecondary" testID="event-detail-host-bio" variant="bodySmall">
              {host.bio}
            </AppText>
          </>
        ) : null}
      </PressableCard>
    </>
  );
}

const styles = StyleSheet.create({
  hostRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.medium,
  },
  hostInfo: {
    flex: 1,
    gap: spacing.extraSmall,
  },
});

export const HostSection = memo(HostSectionComponent);
