/**
 * Spacing scale based on a 4px grid.
 * Use semantic names in layout code; numeric keys for precise composition.
 */
export const spacing = {
  none: 0,
  extraSmall: 4,
  small: 8,
  medium: 12,
  large: 16,
  extraLarge: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  massive: 48,
  giant: 56,
  colossal: 64,
} as const;

export type SpacingToken = keyof typeof spacing;
