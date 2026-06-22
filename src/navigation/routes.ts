import type { EntityId } from '@/types';
import type { Href } from 'expo-router';

/** Canonical application route paths. */
export const ROUTES = {
  root: '/' as const,
  discover: '/(tabs)/discover' as const,
  myEvents: '/(tabs)/my-events' as const,
  createEvent: '/create-event' as const,
  event: (id: EntityId) => `/event/${id}` as Href,
  eventWeb: (id: EntityId) => `/events/${id}` as Href,
  host: (id: EntityId) => `/host/${id}` as Href,
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
