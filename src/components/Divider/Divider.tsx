import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/theme';

import type { AccessibilityProps } from '../shared/types';

export type DividerProps = AccessibilityProps & {
  inset?: boolean;
};

function DividerComponent({ inset = false, accessibilityLabel = 'Divider', testID }: DividerProps) {
  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="none"
      testID={testID}
      style={[styles.divider, inset && styles.inset]}
    />
  );
}

const styles = StyleSheet.create({
  divider: {
    backgroundColor: colors.divider,
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
  inset: {
    marginHorizontal: spacing.large,
  },
});

export const Divider = memo(DividerComponent);
