/** Centralized AsyncStorage key constants. No storage implementation in this layer. */
export const STORAGE_KEYS = {
  RSVP: '@community-events/rsvp',
  USER_SETTINGS: '@community-events/user-settings',
  LAST_CATEGORY_FILTER: '@community-events/last-category-filter',
  NEARBY_FILTER: '@community-events/nearby-filter',
  USER_LOCATION: '@community-events/user-location',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
