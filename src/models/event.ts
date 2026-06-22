import type { EntityId, UrlString } from '@/types';

import type { Category } from './category';
import type { Coordinates } from './coordinates';
import type { Host } from './host';
import type { EventLocation } from './location';

/**
 * Core event domain model.
 * UI and features must depend on this shape, never on raw API payloads.
 */
export type Event = {
  id: EntityId;
  title: string;
  description: string;
  category: Category;
  startDate: Date;
  endDate: Date;
  location: EventLocation;
  coverImage: UrlString;
  host: Host;
  attendeeCount: number;
  isRSVPed: boolean;
  isPast: boolean;
  /** Null when coordinates are not yet available from the API. */
  coordinates: Coordinates | null;
  createdAt: Date;
  updatedAt: Date;
};
