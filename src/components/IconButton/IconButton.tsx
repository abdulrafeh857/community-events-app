import { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import type { AccessibilityProps } from '../shared/types';

export type IconButtonProps = AccessibilityProps & {
  icon: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
};

const touchTargetMap = {
  small: spacing.xxxl,
  medium: spacing.huge,
  large: spacing.massive,
} as const;

const hitSlopMap = {
  small: spacing.medium,
  medium: spacing.small,
  large: spacing.small,
} as const;

function IconButtonComponent({
  icon,
  onPress,
  disabled = false,
  size = 'medium',
  accessibilityLabel,
  testID,
}: IconButtonProps) {
  const dimension = touchTargetMap[size];
  const hitSlop = hitSlopMap[size];

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      hitSlop={hitSlop}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          height: dimension,
          width: dimension,
        },
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}
      testID={testID}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: radius.round,
    justifyContent: 'center',
  },
  pressed: {
    backgroundColor: colors.divider,
  },
  disabled: {
    opacity: 0.5,
  },
});

export const IconButton = memo(IconButtonComponent);
