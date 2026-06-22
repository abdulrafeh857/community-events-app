import { API_ENDPOINTS } from '@/config/api';

/**
 * Centralized API endpoint paths for the data layer.
 * Re-exports config endpoints and adds data-layer-specific routes.
 */
export const ENDPOINTS = {
  events: API_ENDPOINTS.events,
  eventById: API_ENDPOINTS.event,
  hostById: API_ENDPOINTS.host,
  myEvents: API_ENDPOINTS.myEvents,
  rsvpToggle: '/rsvp/toggle',
} as const;

export type EndpointKey = keyof typeof ENDPOINTS;
