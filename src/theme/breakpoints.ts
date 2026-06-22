import type { BreakpointName } from './types';

/**
 * Responsive breakpoints aligned with the assignment grid requirement:
 * 1 column on phone, 2 columns at tablet (≥768px) and above.
 */
export const breakpoints = {
  /** Tablet layout — 2-column grid threshold. */
  tablet: 768,
  /** Desktop / wide web layout. */
  desktop: 1024,
} as const;

/** Minimum width required for each breakpoint category. */
export const breakpointMinWidths: Record<BreakpointName, number> = {
  phone: 0,
  tablet: breakpoints.tablet,
  desktop: breakpoints.desktop,
};

/** Column count per breakpoint for grid layouts. */
export const columnCountByBreakpoint: Record<BreakpointName, 1 | 2 | 3> = {
  phone: 1,
  tablet: 2,
  desktop: 3,
};
