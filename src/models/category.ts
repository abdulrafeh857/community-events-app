/** Supported event category identifiers. */
export const CATEGORY_VALUES = ['music', 'sports', 'tech', 'food', 'other'] as const;

/** Strong union of all supported event categories. */
export type Category = (typeof CATEGORY_VALUES)[number];

/** Display metadata for a category, supporting future icons and colors. */
export type CategoryMetadata = {
  id: Category;
  label: string;
  /** Icon identifier for future icon library integration. */
  icon: string;
  /** Semantic color token name from the design system. */
  colorToken: string;
};

/** Static metadata registry for all supported categories. */
export const CATEGORY_METADATA: Record<Category, CategoryMetadata> = {
  music: {
    id: 'music',
    label: 'Music',
    icon: 'music',
    colorToken: 'secondary',
  },
  sports: {
    id: 'sports',
    label: 'Sports',
    icon: 'sports',
    colorToken: 'success',
  },
  tech: {
    id: 'tech',
    label: 'Tech',
    icon: 'tech',
    colorToken: 'info',
  },
  food: {
    id: 'food',
    label: 'Food',
    icon: 'food',
    colorToken: 'warning',
  },
  other: {
    id: 'other',
    label: 'Other',
    icon: 'other',
    colorToken: 'textSecondary',
  },
};
