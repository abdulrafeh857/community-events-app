import type { EntityId, UrlString } from '@/types';

/** Event attendee displayed in attendee lists. */
export type Attendee = {
  id: EntityId;
  name: string;
  avatar: UrlString;
  isCurrentUser: boolean;
};
