import { memo } from 'react';
import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';

import { colors, typography, type ThemeColors, type TypographyVariant } from '@/theme';

import type { AccessibilityProps } from '../shared/types';

export type AppTextColor = keyof Pick<
  ThemeColors,
  | 'textPrimary'
  | 'textSecondary'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'white'
  | 'disabled'
>;

export type AppTextProps = AccessibilityProps &
  Pick<TextProps, 'numberOfLines' | 'onPress' | 'selectable'> & {
    children: React.ReactNode;
    variant?: TypographyVariant;
    color?: AppTextColor;
    weight?: TextStyle['fontWeight'];
    align?: TextStyle['textAlign'];
    style?: TextStyle;
  };

function AppTextComponent({
  children,
  variant = 'body',
  color = 'textPrimary',
  weight,
  align,
  numberOfLines,
  onPress,
  selectable,
  style,
  accessibilityLabel,
  accessibilityRole,
  testID,
}: AppTextProps) {
  return (
    <Text
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityRole ?? (onPress ? 'button' : 'text')}
      numberOfLines={numberOfLines}
      onPress={onPress}
      selectable={selectable}
      style={[
        typography[variant],
        styles.base,
        { color: colors[color] },
        weight !== undefined && { fontWeight: weight },
        align !== undefined && { textAlign: align },
        style,
      ]}
      testID={testID}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    flexShrink: 1,
  },
});

export const AppText = memo(AppTextComponent);
