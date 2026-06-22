import { StyleSheet, View } from 'react-native';

import { layout, spacing } from '@/theme';

import { AppIcon } from '../AppIcon';
import { AppText } from '../AppText';
import { IconButton } from '../IconButton';
import type { AccessibilityProps } from '../shared/types';

export type AppHeaderProps = AccessibilityProps & {
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  rightAction?: React.ReactNode;
};

export function AppHeader({
  title,
  subtitle,
  onBackPress,
  rightAction,
  accessibilityLabel,
  testID,
}: AppHeaderProps) {
  return (
    <View
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityRole="header"
      style={styles.container}
      testID={testID}
    >
      <View style={styles.sideSlot}>
        {onBackPress !== undefined ? (
          <IconButton
            accessibilityLabel="Go back"
            icon={<AppIcon color="primary" name="chevron-back" size="small" />}
            onPress={onBackPress}
            size="small"
            testID={testID ? `${testID}-back` : undefined}
          />
        ) : null}
      </View>

      <View style={styles.titleContainer}>
        <AppText align="center" numberOfLines={1} variant="title">
          {title}
        </AppText>
        {subtitle !== undefined ? (
          <AppText align="center" color="textSecondary" numberOfLines={2} variant="bodySmall">
            {subtitle}
          </AppText>
        ) : null}
      </View>

      <View style={[styles.sideSlot, styles.rightSlot]}>{rightAction}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.small,
    paddingBottom: spacing.medium,
    paddingTop: spacing.small,
    width: '100%',
  },
  rightSlot: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    minWidth: spacing.huge,
  },
  sideSlot: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: spacing.huge,
  },
  titleContainer: {
    flex: 1,
    gap: spacing.extraSmall,
    paddingHorizontal: layout.surfacePadding,
  },
});
