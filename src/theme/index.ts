import { breakpoints, breakpointMinWidths, columnCountByBreakpoint } from './breakpoints';
import { colors, colorSchemes, darkColors, lightColors } from './colors';
import { layout } from './layout';
import { radius, type RadiusToken } from './radius';
import { shadows, type ShadowLevel } from './shadows';
import { spacing, type SpacingToken } from './spacing';
import { typography, type TypographyVariant } from './typography';
import {
  getBreakpoint,
  getColumnCount,
  getResponsiveValue,
  isDesktop,
  isPhone,
  isTablet,
} from './responsive';
import type {
  BreakpointName,
  ColorSchemeName,
  ShadowToken,
  ThemeColors,
  TypographyToken,
} from './types';

export {
  breakpoints,
  breakpointMinWidths,
  columnCountByBreakpoint,
  colors,
  colorSchemes,
  darkColors,
  getBreakpoint,
  getColumnCount,
  getResponsiveValue,
  isDesktop,
  isPhone,
  isTablet,
  layout,
  lightColors,
  radius,
  shadows,
  spacing,
  typography,
  type BreakpointName,
  type ColorSchemeName,
  type RadiusToken,
  type ShadowLevel,
  type ShadowToken,
  type SpacingToken,
  type ThemeColors,
  type TypographyToken,
  type TypographyVariant,
};

/** Aggregated design system for consumers that prefer a single object. */
export const theme = {
  colors,
  colorSchemes,
  spacing,
  typography,
  radius,
  shadows,
  breakpoints,
  layout,
} as const;
