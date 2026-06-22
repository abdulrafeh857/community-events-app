import { memo } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { colors, layout, radius, shadows, type RadiusToken, type ShadowLevel } from '@/theme';

import type { AccessibilityProps } from '../shared/types';

export type PressableCardProps = AccessibilityProps & {
  children: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  shadow?: ShadowLevel;
  borderRadius?: RadiusToken;
  style?: StyleProp<ViewStyle>;
};

function PressableCardComponent({
  children,
  onPress,
  disabled = false,
  shadow = 'small',
  borderRadius: borderRadiusToken = 'large',
  style,
  accessibilityLabel,
  testID,
}: PressableCardProps) {
  const isInteractive = onPress !== undefined && !disabled;
  const cornerRadius = radius[borderRadiusToken];

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={isInteractive ? 'button' : undefined}
      accessibilityState={{ disabled }}
      disabled={!isInteractive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        shadows[shadow],
        {
          borderRadius: cornerRadius,
        },
        pressed && isInteractive && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
      testID={testID}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    padding: layout.surfacePadding,
  },
  pressed: {
    opacity: 0.92,
  },
  disabled: {
    opacity: 0.6,
  },
});

export const PressableCard = memo(PressableCardComponent);
