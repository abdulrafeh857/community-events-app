import { STORAGE_KEYS } from '@/constants/storage';
import type { Category } from '@/models/category';
import type { Coordinates } from '@/models/coordinates';
import { storage } from '@/storage';
import { isValidCategory } from '@/utils/validation';

type PersistedUserSettings = {
  lastSyncTimestamp: string | null;
};

/** Loads persisted RSVP event ids from storage. */
export async function loadRsvpedEventIds(): Promise<string[]> {
  const raw = await storage.getItem(STORAGE_KEYS.RSVP);

  if (raw === null) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((id): id is string => typeof id === 'string');
  } catch {
    return [];
  }
}

/** Persists RSVP event ids to storage. */
export async function saveRsvpedEventIds(eventIds: string[]): Promise<void> {
  await storage.setItem(STORAGE_KEYS.RSVP, JSON.stringify(eventIds));
}

/** Loads the last selected category filter from storage. */
export async function loadSelectedCategory(): Promise<Category | null> {
  const raw = await storage.getItem(STORAGE_KEYS.LAST_CATEGORY_FILTER);

  if (raw === null) {
    return null;
  }

  return isValidCategory(raw) ? raw : null;
}

/** Persists the selected category filter to storage. */
export async function saveSelectedCategory(category: Category | null): Promise<void> {
  if (category === null) {
    await storage.removeItem(STORAGE_KEYS.LAST_CATEGORY_FILTER);
    return;
  }

  await storage.setItem(STORAGE_KEYS.LAST_CATEGORY_FILTER, category);
}

/** Loads the last sync timestamp from user settings storage. */
export async function loadLastSyncTimestamp(): Promise<Date | null> {
  const raw = await storage.getItem(STORAGE_KEYS.USER_SETTINGS);

  if (raw === null) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as PersistedUserSettings;

    if (parsed.lastSyncTimestamp === null) {
      return null;
    }

    const date = new Date(parsed.lastSyncTimestamp);
    return Number.isNaN(date.getTime()) ? null : date;
  } catch {
    return null;
  }
}

/** Persists the last sync timestamp to user settings storage. */
export async function saveLastSyncTimestamp(timestamp: Date): Promise<void> {
  const existingRaw = await storage.getItem(STORAGE_KEYS.USER_SETTINGS);
  let existing: PersistedUserSettings = { lastSyncTimestamp: null };

  if (existingRaw !== null) {
    try {
      existing = JSON.parse(existingRaw) as PersistedUserSettings;
    } catch {
      existing = { lastSyncTimestamp: null };
    }
  }

  const next: PersistedUserSettings = {
    ...existing,
    lastSyncTimestamp: timestamp.toISOString(),
  };

  await storage.setItem(STORAGE_KEYS.USER_SETTINGS, JSON.stringify(next));
}

type PersistedCoordinates = {
  latitude: number;
  longitude: number;
};

function isValidCoordinates(value: unknown): value is PersistedCoordinates {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return typeof candidate.latitude === 'number' && typeof candidate.longitude === 'number';
}

/** Loads the nearby-only filter preference from storage. */
export async function loadNearbyFilterEnabled(): Promise<boolean> {
  const raw = await storage.getItem(STORAGE_KEYS.NEARBY_FILTER);
  return raw === 'true';
}

/** Persists the nearby-only filter preference to storage. */
export async function saveNearbyFilterEnabled(enabled: boolean): Promise<void> {
  await storage.setItem(STORAGE_KEYS.NEARBY_FILTER, enabled ? 'true' : 'false');
}

/** Loads the last known user location from storage. */
export async function loadUserLocation(): Promise<Coordinates | null> {
  const raw = await storage.getItem(STORAGE_KEYS.USER_LOCATION);

  if (raw === null) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    return isValidCoordinates(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/** Persists the user location to storage. */
export async function saveUserLocation(location: Coordinates | null): Promise<void> {
  if (location === null) {
    await storage.removeItem(STORAGE_KEYS.USER_LOCATION);
    return;
  }

  await storage.setItem(STORAGE_KEYS.USER_LOCATION, JSON.stringify(location));
}
