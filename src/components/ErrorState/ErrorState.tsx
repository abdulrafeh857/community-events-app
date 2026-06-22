import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { AppText } from '../AppText';
import type { AccessibilityProps } from '../shared/types';

export type ErrorStateProps = AccessibilityProps & {
  title?: string;
  message: string;
  onRetry?: () => void;
};

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  accessibilityLabel,
  testID,
}: ErrorStateProps) {
  return (
    <View
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityRole="alert"
      style={styles.container}
      testID={testID}
    >
      <AppText align="center" color="error" variant="title">
        {title}
      </AppText>

      <AppText align="center" color="textSecondary" variant="body">
        {message}
      </AppText>

      {onRetry !== undefined ? (
        <Pressable
          accessibilityLabel="Retry"
          accessibilityRole="button"
          onPress={onRetry}
          style={({ pressed }) => [styles.retryButton, pressed && styles.pressed]}
          testID={testID ? `${testID}-retry` : undefined}
        >
          <AppText color="white" variant="button">
            Try again
          </AppText>
        </Pressable>
      ) : null}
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
  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.medium,
    marginTop: spacing.small,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.medium,
  },
  pressed: {
    opacity: 0.9,
  },
});
