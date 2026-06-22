import type {
  ToggleRsvpErrorPayload,
  ToggleRsvpOptimisticPayload,
  ToggleRsvpSuccessPayload,
} from '../rsvp/rsvp.types';

export type HydrateRsvpAction = {
  type: 'HYDRATE_RSVP';
  payload: string[];
};

export type ToggleRsvpOptimisticAction = {
  type: 'TOGGLE_RSVP_OPTIMISTIC';
  payload: ToggleRsvpOptimisticPayload;
};

export type ToggleRsvpSuccessAction = {
  type: 'TOGGLE_RSVP_SUCCESS';
  payload: ToggleRsvpSuccessPayload;
};

export type ToggleRsvpErrorAction = {
  type: 'TOGGLE_RSVP_ERROR';
  payload: ToggleRsvpErrorPayload;
};

export type ClearRsvpErrorAction = {
  type: 'CLEAR_RSVP_ERROR';
};

export type RsvpAction =
  | HydrateRsvpAction
  | ToggleRsvpOptimisticAction
  | ToggleRsvpSuccessAction
  | ToggleRsvpErrorAction
  | ClearRsvpErrorAction;
