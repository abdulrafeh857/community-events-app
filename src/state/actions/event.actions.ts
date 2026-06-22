import type { Attendee } from '@/models/attendee';
import type { Event } from '@/models/event';
import type { ApplicationError } from '@/models/error';

import type { FetchEventsSuccessPayload, UpdateEventRsvpPayload } from '../events/event.types';

export type FetchEventsStartAction = { type: 'FETCH_EVENTS_START' };
export type FetchEventsSuccessAction = {
  type: 'FETCH_EVENTS_SUCCESS';
  payload: FetchEventsSuccessPayload;
};
export type FetchEventsErrorAction = {
  type: 'FETCH_EVENTS_ERROR';
  payload: ApplicationError;
};

export type RefreshEventsStartAction = { type: 'REFRESH_EVENTS_START' };
export type RefreshEventsSuccessAction = {
  type: 'REFRESH_EVENTS_SUCCESS';
  payload: FetchEventsSuccessPayload;
};
export type RefreshEventsErrorAction = {
  type: 'REFRESH_EVENTS_ERROR';
  payload: ApplicationError;
};

export type SetSelectedEventAction = {
  type: 'SET_SELECTED_EVENT';
  payload: Event | null;
};

export type FetchEventStartAction = { type: 'FETCH_EVENT_START' };
export type FetchEventSuccessAction = {
  type: 'FETCH_EVENT_SUCCESS';
  payload: Event;
};
export type FetchEventErrorAction = {
  type: 'FETCH_EVENT_ERROR';
  payload: ApplicationError;
};

export type UpdateEventRsvpStatusAction = {
  type: 'UPDATE_EVENT_RSVP_STATUS';
  payload: UpdateEventRsvpPayload;
};

export type FetchAttendeesStartAction = { type: 'FETCH_ATTENDEES_START' };
export type FetchAttendeesSuccessAction = {
  type: 'FETCH_ATTENDEES_SUCCESS';
  payload: Attendee[];
};
export type FetchAttendeesErrorAction = {
  type: 'FETCH_ATTENDEES_ERROR';
  payload: ApplicationError;
};

export type AddEventAction = {
  type: 'ADD_EVENT';
  payload: Event;
};

export type EventAction =
  | FetchEventsStartAction
  | FetchEventsSuccessAction
  | FetchEventsErrorAction
  | RefreshEventsStartAction
  | RefreshEventsSuccessAction
  | RefreshEventsErrorAction
  | SetSelectedEventAction
  | FetchEventStartAction
  | FetchEventSuccessAction
  | FetchEventErrorAction
  | UpdateEventRsvpStatusAction
  | FetchAttendeesStartAction
  | FetchAttendeesSuccessAction
  | FetchAttendeesErrorAction
  | AddEventAction;
