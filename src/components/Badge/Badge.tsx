import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { AppText, type AppTextColor } from '../AppText';
import type { AccessibilityProps } from '../shared/types';

export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline';

export type BadgeProps = AccessibilityProps & {
  label: string;
  variant?: BadgeVariant;
};

type BadgeStyle = {
  backgroundColor: string;
  borderColor: string;
  textColor: AppTextColor;
};

const variantStyles: Record<BadgeVariant, BadgeStyle> = {
  primary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    textColor: 'white',
  },
  secondary: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
    textColor: 'white',
  },
  success: {
    backgroundColor: colors.success,
    borderColor: colors.success,
    textColor: 'white',
  },
  warning: {
    backgroundColor: colors.warning,
    borderColor: colors.warning,
    textColor: 'white',
  },
  error: {
    backgroundColor: colors.error,
    borderColor: colors.error,
    textColor: 'white',
  },
  outline: {
    backgroundColor: colors.transparent,
    borderColor: colors.border,
    textColor: 'textSecondary',
  },
};

function BadgeComponent({ label, variant = 'primary', accessibilityLabel, testID }: BadgeProps) {
  const variantStyle = variantStyles[variant];

  return (
    <View
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole="text"
      style={[
        styles.badge,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderColor: variantStyle.borderColor,
        },
      ]}
      testID={testID}
    >
      <AppText color={variantStyle.textColor} variant="caption">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.round,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.extraSmall,
  },
});

export const Badge = memo(BadgeComponent);
