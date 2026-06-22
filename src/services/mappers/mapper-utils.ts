import type { APIError } from '@/types';

/** Parses an ISO 8601 date string into a Date object. */
export function parseISODate(value: string): Date {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ISO date string: ${value}`);
  }

  return date;
}

/** Type guard for API error payloads embedded in responses. */
export function isApiErrorPayload(value: unknown): value is APIError {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.code === 'string' &&
    typeof candidate.message === 'string' &&
    typeof candidate.status === 'number'
  );
}
