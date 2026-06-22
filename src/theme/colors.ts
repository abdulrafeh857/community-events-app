import type { ColorSchemeName, ThemeColors } from './types';

/**
 * Internal palette primitives.
 * Not exported — semantic tokens are the public API.
 */
const palette = {
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  slate50: '#F8FAFC',
  slate100: '#F1F5F9',
  slate200: '#E2E8F0',
  slate300: '#CBD5E1',
  slate400: '#94A3B8',
  slate500: '#64748B',
  slate600: '#475569',
  slate700: '#334155',
  slate800: '#1E293B',
  slate900: '#0F172A',

  blue500: '#3B82F6',
  blue600: '#2563EB',
  blue700: '#1D4ED8',

  violet500: '#8B5CF6',
  violet600: '#7C3AED',

  green500: '#22C55E',
  green600: '#16A34A',

  amber500: '#F59E0B',
  amber600: '#D97706',

  red500: '#EF4444',
  red600: '#DC2626',

  sky500: '#0EA5E9',
  sky600: '#0284C7',
} as const;

/** Light theme semantic colors — default application palette. */
export const lightColors: ThemeColors = {
  background: palette.slate50,
  surface: palette.white,
  primary: palette.blue600,
  secondary: palette.violet600,
  textPrimary: palette.slate900,
  textSecondary: palette.slate500,
  border: palette.slate200,
  divider: palette.slate100,
  success: palette.green600,
  warning: palette.amber600,
  error: palette.red600,
  info: palette.sky600,
  white: palette.white,
  black: palette.black,
  transparent: palette.transparent,
  disabled: palette.slate300,
  overlay: 'rgba(15, 23, 42, 0.48)',
};

/**
 * Dark theme semantic colors — prepared for future theme switching.
 * Not active by default; mirrors the light token contract.
 */
export const darkColors: ThemeColors = {
  background: palette.slate900,
  surface: palette.slate800,
  primary: palette.blue500,
  secondary: palette.violet500,
  textPrimary: palette.slate50,
  textSecondary: palette.slate400,
  border: palette.slate700,
  divider: palette.slate800,
  success: palette.green500,
  warning: palette.amber500,
  error: palette.red500,
  info: palette.sky500,
  white: palette.white,
  black: palette.black,
  transparent: palette.transparent,
  disabled: palette.slate600,
  overlay: 'rgba(0, 0, 0, 0.64)',
};

/** Color schemes keyed by scheme name for future Context / appearance integration. */
export const colorSchemes: Record<ColorSchemeName, ThemeColors> = {
  light: lightColors,
  dark: darkColors,
};

/** Active semantic colors. Defaults to light until theme switching is implemented. */
export const colors: ThemeColors = lightColors;
