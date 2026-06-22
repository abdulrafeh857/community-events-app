import type { Host } from '@/models/host';
import type { HostApiResponse } from '@/services/api/types';

import type { MapHostApiToDomain } from './event.mapper';

/** Maps a raw API host payload to the domain Host model. */
export const mapHostApiToDomain: MapHostApiToDomain = (response: HostApiResponse): Host => ({
  id: response.id,
  name: response.name,
  avatar: response.avatar,
  bio: response.bio,
  organization: response.organization,
  verified: response.verified,
  socialLinks: response.social_links.map((link) => ({
    platform: link.platform,
    url: link.url,
  })),
});
