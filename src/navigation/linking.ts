/** Supported deep link URL prefixes. */
export const LINKING_PREFIXES = ['eventsapp://', 'https://app'] as const;

/**
 * Expo Router linking configuration.
 * Maps native and web deep links to file-based routes.
 *
 * Native: eventsapp://event/{id}
 * Web:    https://app/events/{id}
 */
export const linkingConfig = {
  prefixes: [...LINKING_PREFIXES],
  config: {
    screens: {
      index: '',
      '(tabs)': {
        screens: {
          discover: 'discover',
          'my-events': 'my-events',
        },
      },
      event: {
        path: 'event',
        screens: {
          '[id]': ':id',
        },
      },
      events: {
        path: 'events',
        screens: {
          '[id]': ':id',
        },
      },
      host: {
        path: 'host',
        screens: {
          '[id]': ':id',
        },
      },
    },
  },
} as const;

/** Native deep link pattern for event detail. */
export function getEventDeepLink(id: string): string {
  return `eventsapp://event/${id}`;
}

/** Web deep link pattern for event detail. */
export function getEventWebLink(id: string): string {
  return `https://app/events/${id}`;
}
