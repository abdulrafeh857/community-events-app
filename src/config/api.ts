/** API endpoint path builders. */
export const API_ENDPOINTS = {
  events: '/events',
  event: (eventId: string) => `/events/${eventId}`,
  myEvents: '/me/events',
  rsvp: (eventId: string) => `/events/${eventId}/rsvp`,
  attendees: (eventId: string) => `/events/${eventId}/attendees`,
  host: (hostId: string) => `/hosts/${hostId}`,
} as const;

/** API client configuration. Fetch implementation deferred to the service layer. */
export const API_CONFIG = {
  /** Interview mock API — falls back to local sample.json when unavailable. */
  demoEventsUrl: process.env.EXPO_PUBLIC_DEMO_EVENTS_URL ?? 'https://mocki.io/v1/demo-events-api',
  /** Default geofence radius for nearby event filtering (kilometres). */
  nearbyRadiusKm: 25,
  baseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://api.communityevents.app/v1',
  timeoutMs: 30_000,
  defaultPageSize: 20,
  endpoints: API_ENDPOINTS,
} as const;

export type ApiConfig = typeof API_CONFIG;
