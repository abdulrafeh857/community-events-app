import type { ApplicationError, ApplicationErrorCode } from '@/models/error';
import type { APIError } from '@/types';

type CreateApplicationErrorParams = {
  code: ApplicationErrorCode;
  message: string;
  status?: number | null;
  retryable?: boolean;
};

/** Creates a normalized ApplicationError with a timestamp. */
export function createApplicationError({
  code,
  message,
  status = null,
  retryable = false,
}: CreateApplicationErrorParams): ApplicationError {
  return {
    code,
    message,
    status,
    retryable,
    timestamp: new Date(),
  };
}

/** Maps an HTTP status code to a domain error code. */
export function mapHttpStatusToErrorCode(status: number): ApplicationErrorCode {
  if (status === 401) {
    return 'UNAUTHORIZED';
  }

  if (status === 403) {
    return 'FORBIDDEN';
  }

  if (status === 404) {
    return 'NOT_FOUND';
  }

  if (status === 408) {
    return 'TIMEOUT';
  }

  if (status >= 400 && status < 500) {
    return 'VALIDATION_ERROR';
  }

  if (status >= 500) {
    return 'SERVER_ERROR';
  }

  return 'UNKNOWN';
}

/** Returns true when an HTTP status represents a retryable failure. */
export function isRetryableHttpStatus(status: number): boolean {
  return status === 408 || status === 429 || status >= 500;
}

/** Maps a transport-layer API error payload to ApplicationError. */
export function mapApiErrorToApplicationError(error: APIError): ApplicationError {
  const code = mapHttpStatusToErrorCode(error.status);

  return createApplicationError({
    code,
    message: error.message,
    status: error.status,
    retryable: isRetryableHttpStatus(error.status),
  });
}

/** Normalizes any thrown value into an ApplicationError. */
export function normalizeError(error: unknown): ApplicationError {
  if (isApplicationError(error)) {
    return error;
  }

  if (error instanceof DOMException && error.name === 'AbortError') {
    return createApplicationError({
      code: 'TIMEOUT',
      message: 'The request timed out. Please try again.',
      retryable: true,
    });
  }

  if (error instanceof TypeError) {
    return createApplicationError({
      code: 'NETWORK_ERROR',
      message: 'Unable to reach the server. Check your connection and try again.',
      retryable: true,
    });
  }

  if (isApiErrorLike(error)) {
    return mapApiErrorToApplicationError(error);
  }

  if (error instanceof Error) {
    return createApplicationError({
      code: 'UNKNOWN',
      message: error.message,
      retryable: false,
    });
  }

  return createApplicationError({
    code: 'UNKNOWN',
    message: 'An unexpected error occurred.',
    retryable: false,
  });
}

function isApplicationError(error: unknown): error is ApplicationError {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as Record<string, unknown>;

  return (
    typeof candidate.code === 'string' &&
    typeof candidate.message === 'string' &&
    typeof candidate.retryable === 'boolean' &&
    candidate.timestamp instanceof Date
  );
}

function isApiErrorLike(error: unknown): error is APIError {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as Record<string, unknown>;

  return (
    typeof candidate.code === 'string' &&
    typeof candidate.message === 'string' &&
    typeof candidate.status === 'number'
  );
}
