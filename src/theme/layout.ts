import { spacing } from './spacing';

/**
 * Layout constants derived from the spacing scale.
 * Centralizes repeated layout decisions across screens.
 */
export const layout = {
  /** Default horizontal inset for screen content on phone. */
  screenHorizontalPadding: spacing.large,
  /** Increased horizontal inset on tablet and desktop. */
  screenHorizontalPaddingWide: spacing.xxl,
  /** Vertical gap between major screen sections. */
  sectionSpacing: spacing.xxxl,
  /** Maximum readable content width on large screens. */
  contentMaxWidth: 1200,
  /** Gap between items in responsive grids. */
  gridGap: spacing.large,
  /** Additional inset applied around safe-area edges beyond system insets. */
  safeAreaExtraSpacing: spacing.small,
  /** Standard internal padding for cards and surfaces. */
  surfacePadding: spacing.large,
  /** Compact internal padding for dense list rows. */
  surfacePaddingCompact: spacing.medium,
} as const;
