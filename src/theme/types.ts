import type { TextStyle, ViewStyle } from 'react-native';

/** Supported color scheme identifiers for theme switching. */
export type ColorSchemeName = 'light' | 'dark';

/** Semantic color roles consumed by UI components. */
export type ThemeColors = {
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  divider: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  white: string;
  black: string;
  transparent: string;
  disabled: string;
  overlay: string;
};

/** Typography style contract using Expo system fonts. */
export type TypographyToken = Pick<
  TextStyle,
  'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'
>;

/** Cross-platform shadow token compatible with React Native ViewStyle. */
export type ShadowToken = Pick<
  ViewStyle,
  'shadowColor' | 'shadowOffset' | 'shadowOpacity' | 'shadowRadius' | 'elevation'
>;

/** Device category derived from viewport width. */
export type BreakpointName = 'phone' | 'tablet' | 'desktop';
