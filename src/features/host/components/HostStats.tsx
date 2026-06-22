import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components';
import type { HostStats as HostStatsData } from '@/features/host/utils/selectHostProfile';
import { colors, radius, spacing } from '@/theme';

export type HostStatsProps = {
  stats: HostStatsData;
};

function StatItem({ label, value, testID }: { label: string; value: number; testID: string }) {
  return (
    <View accessibilityLabel={`${value} ${label}`} style={styles.statItem} testID={testID}>
      <AppText align="center" variant="title">
        {value}
      </AppText>
      <AppText align="center" color="textSecondary" variant="caption">
        {label}
      </AppText>
    </View>
  );
}

function HostStatsComponent({ stats }: HostStatsProps) {
  return (
    <View
      accessibilityLabel="Host event statistics"
      style={styles.container}
      testID="host-profile-stats"
    >
      <StatItem label="Total events" testID="host-stat-total" value={stats.total} />
      <StatItem label="Upcoming" testID="host-stat-upcoming" value={stats.upcoming} />
      <StatItem label="Past" testID="host-stat-past" value={stats.past} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.large,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.medium,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
    gap: spacing.extraSmall,
  },
});

export const HostStats = memo(HostStatsComponent);
