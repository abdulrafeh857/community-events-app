import type { UrlString, EntityId } from '@/types';

import type { SocialLinks } from './social-links';

/** Event host profile displayed on event detail screens. */
export type Host = {
  id: EntityId;
  name: string;
  avatar: UrlString;
  bio: string;
  organization: string;
  verified: boolean;
  socialLinks: SocialLinks;
};
