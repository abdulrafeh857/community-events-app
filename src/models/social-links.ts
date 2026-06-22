import type { UrlString } from '@/types';

/** External social profile link for a host. */
export type SocialLink = {
  platform: string;
  url: UrlString;
};

/** Collection of host social profile links. */
export type SocialLinks = readonly SocialLink[];
