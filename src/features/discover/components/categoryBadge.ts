import type { BadgeVariant } from '@/components';
import type { Category } from '@/models/category';

/** Maps event categories to badge presentation variants. */
export const CATEGORY_BADGE_VARIANTS: Record<Category, BadgeVariant> = {
  music: 'secondary',
  sports: 'success',
  tech: 'primary',
  food: 'warning',
  other: 'outline',
};
