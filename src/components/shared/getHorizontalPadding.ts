import { getResponsiveValue, layout } from '@/theme';

/** Resolves responsive horizontal padding from viewport width. */
export function getHorizontalPadding(width: number): number {
  return getResponsiveValue(width, {
    phone: layout.screenHorizontalPadding,
    tablet: layout.screenHorizontalPaddingWide,
    desktop: layout.screenHorizontalPaddingWide,
  });
}
