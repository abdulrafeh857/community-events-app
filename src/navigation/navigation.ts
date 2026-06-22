import { router } from 'expo-router';

import { ROUTES } from '@/navigation/routes';
import type { EntityId } from '@/types';

/** Navigates back or falls back to Discover when the stack is empty. */
export function goBack(): void {
  if (router.canGoBack()) {
    router.back();
    return;
  }

  router.replace(ROUTES.discover);
}

/** Navigates to the Discover tab. */
export function navigateToDiscover(): void {
  router.push(ROUTES.discover);
}

/** Navigates to the My Events tab. */
export function navigateToMyEvents(): void {
  router.push(ROUTES.myEvents);
}

/** Navigates to the create event screen. */
export function navigateToCreateEvent(): void {
  router.push(ROUTES.createEvent);
}

/** Navigates to the event detail screen. */
export function navigateToEvent(id: EntityId): void {
  router.push(ROUTES.event(id));
}

/** Navigates to the host profile screen. */
export function navigateToHost(id: EntityId): void {
  router.push(ROUTES.host(id));
}

/** Replaces the current route with Discover. */
export function replaceWithDiscover(): void {
  router.replace(ROUTES.discover);
}
