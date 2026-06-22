import type { Category } from '@/models/category';
import type { Event } from '@/models/event';
import type { Coordinates } from '@/models/coordinates';

/** Input for creating a new community event. */
export type CreateEventInput = {
  title: string;
  description: string;
  category: Category;
  startDate: Date;
  location: string;
  coverImageUri: string;
  hostName: string;
  coordinates?: Coordinates | null;
};

export type CreateEventResult = Event;
