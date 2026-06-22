import { breakpointMinWidths, breakpoints, columnCountByBreakpoint } from './breakpoints';
import type { BreakpointName } from './types';

/**
 * Resolves the active breakpoint from a viewport width.
 * Pass width from `useWindowDimensions()` at the call site.
 */
export function getBreakpoint(width: number): BreakpointName {
  if (width >= breakpoints.desktop) {
    return 'desktop';
  }

  if (width >= breakpoints.tablet) {
    return 'tablet';
  }

  return 'phone';
}

/** Returns true when the viewport is at or above the tablet threshold (≥768px). */
export function isTablet(width: number): boolean {
  return width >= breakpointMinWidths.tablet;
}

/** Returns true when the viewport is at or above the desktop threshold (≥1024px). */
export function isDesktop(width: number): boolean {
  return width >= breakpointMinWidths.desktop;
}

/** Returns true when the viewport is below the tablet threshold. */
export function isPhone(width: number): boolean {
  return width < breakpointMinWidths.tablet;
}

/** Grid column count for the current viewport width. */
export function getColumnCount(width: number): 1 | 2 | 3 {
  return columnCountByBreakpoint[getBreakpoint(width)];
}

/** Selects a value based on the current viewport width. */
export function getResponsiveValue<T>(
  width: number,
  values: {
    phone: T;
    tablet?: T;
    desktop?: T;
  },
): T {
  const breakpoint = getBreakpoint(width);

  if (breakpoint === 'desktop' && values.desktop !== undefined) {
    return values.desktop;
  }

  if (breakpoint === 'tablet' && values.tablet !== undefined) {
    return values.tablet;
  }

  return values.phone;
}
