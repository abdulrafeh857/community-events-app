import { StyleSheet, View } from 'react-native';

import { spacing } from '@/theme';

import { AppText } from '../AppText';
import type { AccessibilityProps } from '../shared/types';

export type EmptyStateProps = AccessibilityProps & {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export function EmptyState({
  icon,
  title,
  description,
  action,
  accessibilityLabel,
  testID,
}: EmptyStateProps) {
  return (
    <View
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityRole="text"
      style={styles.container}
      testID={testID}
    >
      {icon !== undefined ? <View style={styles.icon}>{icon}</View> : null}

      <AppText align="center" variant="title">
        {title}
      </AppText>

      {description !== undefined ? (
        <AppText align="center" color="textSecondary" variant="body">
          {description}
        </AppText>
      ) : null}

      {action !== undefined ? <View style={styles.action}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.medium,
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  icon: {
    marginBottom: spacing.small,
  },
  action: {
    marginTop: spacing.small,
  },
});
