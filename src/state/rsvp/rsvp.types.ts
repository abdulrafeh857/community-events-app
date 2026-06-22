import type { ApplicationError } from '@/models/error';

/** Local RSVP state with optimistic update tracking. */
export type RsvpState = {
  rsvpedEventIds: string[];
  togglingEventIds: string[];
  lastError: ApplicationError | null;
  isHydrated: boolean;
};

export const initialRsvpState: RsvpState = {
  rsvpedEventIds: [],
  togglingEventIds: [],
  lastError: null,
  isHydrated: false,
};

export type ToggleRsvpOptimisticPayload = {
  eventId: string;
  isRSVPed: boolean;
};

export type ToggleRsvpSuccessPayload = {
  eventId: string;
  isRSVPed: boolean;
};

export type ToggleRsvpErrorPayload = {
  eventId: string;
  previousIsRSVPed: boolean;
  error: ApplicationError;
};
