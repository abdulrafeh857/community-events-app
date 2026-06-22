import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Avatar, Spacer } from '@/components';
import type { Host } from '@/models/host';
import { getHostInitials } from '@/features/host/utils/hostPresentation';
import { spacing } from '@/theme';

export type HostHeaderProps = {
  host: Host;
};

function HostHeaderComponent({ host }: HostHeaderProps) {
  const initials = useMemo(() => getHostInitials(host.name), [host.name]);
  const hasAvatar = host.avatar.length > 0;
  const hasBio = host.bio.length > 0;
  const hasOrganization = host.organization.length > 0;

  return (
    <View
      accessibilityLabel={`Host profile for ${host.name}`}
      style={styles.container}
      testID="host-profile-header"
    >
      <Avatar
        accessibilityLabel={`${host.name} avatar`}
        imageSource={hasAvatar ? { uri: host.avatar } : undefined}
        initials={initials}
        size="large"
        testID="host-profile-avatar"
      />

      <View style={styles.info}>
        <AppText testID="host-profile-name" variant="heading">
          {host.name}
        </AppText>

        {hasOrganization ? (
          <AppText color="textSecondary" testID="host-profile-organization" variant="bodySmall">
            {host.organization}
          </AppText>
        ) : null}

        {host.verified ? (
          <AppText color="success" testID="host-profile-verified" variant="caption">
            Verified host
          </AppText>
        ) : null}
      </View>

      {hasBio ? (
        <>
          <Spacer size="large" />
          <AppText color="textSecondary" testID="host-profile-bio" variant="body">
            {host.bio}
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
  info: {
    gap: spacing.extraSmall,
    marginTop: spacing.medium,
  },
});

export const HostHeader = memo(HostHeaderComponent);
