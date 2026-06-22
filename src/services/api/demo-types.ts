import type { EntityId, ISODateString, UrlString } from '@/types';

/** Raw event payload from the interview mock API / sample.json. */
export type DemoEventApiResponse = {
  id: EntityId;
  title: string;
  category: string;
  date: ISODateString;
  location: string;
  attendeeCount: number;
  hostName: string;
  imageUrl: UrlString;
  latitude?: number;
  longitude?: number;
};
