/**
 * Border radius tokens for consistent corner treatment.
 * `round` produces fully rounded pill/circle shapes.
 */
export const radius = {
  none: 0,
  small: 4,
  medium: 8,
  large: 12,
  extraLarge: 16,
  round: 9999,
} as const;

export type RadiusToken = keyof typeof radius;
