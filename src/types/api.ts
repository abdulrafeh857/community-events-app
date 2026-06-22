import type { ApplicationError } from '@/models/error';

import type { ISODateString } from './primitives';

/** Standard envelope for single-resource API responses. */
export type APIResponse<T> = {
  data: T;
  success: boolean;
  message: string | null;
  timestamp: ISODateString;
};

/** Standard envelope for paginated list API responses. */
export type PaginatedResponse<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
};

/** Transport-layer error shape returned by the API. */
export type APIError = {
  code: string;
  message: string;
  status: number;
  details: Record<string, string> | null;
};

/** Maps a transport-layer API error to the domain error contract. Implementation pending. */
export type MapApiErrorToApplicationError = (error: APIError) => ApplicationError;
