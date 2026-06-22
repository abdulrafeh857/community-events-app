import { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { AppText } from '../AppText';
import type { AccessibilityProps } from '../shared/types';

export type ChipProps = AccessibilityProps & {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  disabled?: boolean;
};

function ChipComponent({
  label,
  selected = false,
  onPress,
  disabled = false,
  accessibilityLabel,
  testID,
}: ChipProps) {
  const isInteractive = onPress !== undefined && !disabled;

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole={isInteractive ? 'button' : 'text'}
      accessibilityState={{ disabled, selected }}
      disabled={!isInteractive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selected,
        pressed && isInteractive && styles.pressed,
        disabled && styles.disabled,
      ]}
      testID={testID}
    >
      <AppText color={selected ? 'white' : 'textPrimary'} variant="label">
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.round,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: spacing.large,
    paddingVertical: spacing.small,
  },
  selected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
});

export const Chip = memo(ChipComponent);
