import type { Event } from '@/models/event';
import type { EventApiResponse } from '@/services/api/types';
import { isPast } from '@/utils/date/compare';

import { mapCategoryApiToDomain } from './map-category';
import { mapHostApiToDomain } from './map-host';
import { parseISODate } from './mapper-utils';
import type { MapEventApiToDomain, MapEventListApiToDomain } from './event.mapper';

/** Maps a raw API event payload to the domain Event model. */
export const mapEventApiToDomain: MapEventApiToDomain = (response: EventApiResponse): Event => {
  const startDate = parseISODate(response.start_date);
  const endDate = parseISODate(response.end_date);

  return {
    id: response.id,
    title: response.title,
    description: response.description,
    category: mapCategoryApiToDomain(response.category),
    startDate,
    endDate,
    location: {
      name: response.location.name,
      address: response.location.address,
      city: response.location.city,
      country: response.location.country,
    },
    coverImage: response.cover_image,
    host: mapHostApiToDomain(response.host),
    attendeeCount: response.attendee_count,
    isRSVPed: response.is_rsvped,
    isPast: isPast(endDate),
    coordinates: response.coordinates,
    createdAt: parseISODate(response.created_at),
    updatedAt: parseISODate(response.updated_at),
  };
};

/** Maps a list of API event payloads to domain Event models. */
export const mapEventListApiToDomain: MapEventListApiToDomain = (responses) =>
  responses.map(mapEventApiToDomain);
