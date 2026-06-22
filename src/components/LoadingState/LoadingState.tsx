import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/theme';

import { AppText } from '../AppText';
import type { AccessibilityProps } from '../shared/types';

export type LoadingStateProps = AccessibilityProps & {
  message?: string;
  variant?: 'fullscreen' | 'inline';
};

export function LoadingState({
  message,
  variant = 'inline',
  accessibilityLabel,
  testID,
}: LoadingStateProps) {
  const label = accessibilityLabel ?? message ?? 'Loading';

  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      style={[styles.container, variant === 'fullscreen' && styles.fullscreen]}
      testID={testID}
    >
      <ActivityIndicator color={colors.primary} size="large" />
      {message !== undefined ? (
        <AppText align="center" color="textSecondary" variant="bodySmall">
          {message}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.medium,
    justifyContent: 'center',
    padding: spacing.large,
  },
  fullscreen: {
    flex: 1,
  },
});
