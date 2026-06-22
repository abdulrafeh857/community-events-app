import type { EntityId } from '@/types';

/** Typed route parameters for the event detail screen. */
export type EventRouteParams = {
  id: EntityId;
};

/** Typed route parameters for the host profile screen. */
export type HostRouteParams = {
  id: EntityId;
};

/** Parses and validates event route params from the URL. */
export function parseEventRouteParams(
  params: Record<string, string | string[] | undefined>,
): EventRouteParams | null {
  const rawId = params.id;

  if (typeof rawId !== 'string' || rawId.length === 0) {
    return null;
  }

  return { id: rawId };
}

/** Parses and validates host route params from the URL. */
export function parseHostRouteParams(
  params: Record<string, string | string[] | undefined>,
): HostRouteParams | null {
  const rawId = params.id;

  if (typeof rawId !== 'string' || rawId.length === 0) {
    return null;
  }

  return { id: rawId };
}
