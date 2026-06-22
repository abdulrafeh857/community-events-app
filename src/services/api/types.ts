import type { ISODateString, UrlString, EntityId } from '@/types';

/** Raw social link shape from the API. */
export type SocialLinkApiResponse = {
  platform: string;
  url: UrlString;
};

/** Raw host payload from the API. */
export type HostApiResponse = {
  id: EntityId;
  name: string;
  avatar: UrlString;
  bio: string;
  organization: string;
  verified: boolean;
  social_links: SocialLinkApiResponse[];
};

/** Raw attendee payload from the API. */
export type AttendeeApiResponse = {
  id: EntityId;
  name: string;
  avatar: UrlString;
  is_current_user: boolean;
};

/** Raw event location payload from the API. */
export type EventLocationApiResponse = {
  name: string;
  address: string;
  city: string;
  country: string;
};

/** Raw coordinates payload from the API. Null when unavailable. */
export type CoordinatesApiResponse = {
  latitude: number;
  longitude: number;
} | null;

/** Raw event payload from the API. */
export type EventApiResponse = {
  id: EntityId;
  title: string;
  description: string;
  category: string;
  start_date: ISODateString;
  end_date: ISODateString;
  location: EventLocationApiResponse;
  cover_image: UrlString;
  host: HostApiResponse;
  attendee_count: number;
  is_rsvped: boolean;
  coordinates: CoordinatesApiResponse;
  created_at: ISODateString;
  updated_at: ISODateString;
};

/** Raw RSVP payload from the API. */
export type RsvpApiResponse = {
  event_id: EntityId;
  user_id: EntityId;
  status: string;
  created_at: ISODateString;
  updated_at: ISODateString;
};

/** Raw my-events list item from the API. */
export type MyEventApiResponse = {
  event: EventApiResponse;
  role: string;
  rsvp: RsvpApiResponse | null;
};
