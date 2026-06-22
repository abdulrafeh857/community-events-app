import { isValidCategory } from '@/utils/validation';

import type { MapCategoryApiToDomain } from './category.mapper';

/** Maps a raw API category string to the domain Category union. */
export const mapCategoryApiToDomain: MapCategoryApiToDomain = (value) => {
  const normalized = value.trim().toLowerCase();

  if (isValidCategory(normalized)) {
    return normalized;
  }

  return 'other';
};
