import type { Event } from '@/models/event';
import type { DemoEventApiResponse } from '@/services/api/demo-types';
import { isPast } from '@/utils/date/compare';

import { mapCategoryApiToDomain } from './map-category';
import { parseISODate } from './mapper-utils';

const DEFAULT_EVENT_DURATION_MS = 3 * 60 * 60 * 1000;

function slugifyHostId(hostName: string): string {
  return `host-${hostName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`;
}

/** Maps a demo API event payload to the domain Event model. */
export function mapDemoEventApiToDomain(response: DemoEventApiResponse): Event {
  const startDate = parseISODate(response.date);
  const endDate = new Date(startDate.getTime() + DEFAULT_EVENT_DURATION_MS);
  const hostId = slugifyHostId(response.hostName);
  const timestamp = new Date();

  return {
    id: response.id,
    title: response.title,
    description: `Join us for ${response.title} hosted by ${response.hostName}.`,
    category: mapCategoryApiToDomain(response.category),
    startDate,
    endDate,
    location: {
      name: response.location,
      address: response.location,
      city: 'Dubai',
      country: 'UAE',
    },
    coverImage: response.imageUrl,
    host: {
      id: hostId,
      name: response.hostName,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(response.hostName)}&background=random`,
      bio: `${response.hostName} organizes community events across Dubai.`,
      organization: response.hostName,
      verified: false,
      socialLinks: [],
    },
    attendeeCount: response.attendeeCount,
    isRSVPed: false,
    isPast: isPast(endDate),
    coordinates:
      response.latitude !== undefined && response.longitude !== undefined
        ? { latitude: response.latitude, longitude: response.longitude }
        : null,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

/** Maps a list of demo API events to domain Event models. */
export function mapDemoEventListApiToDomain(responses: DemoEventApiResponse[]): Event[] {
  return responses.map(mapDemoEventApiToDomain);
}
