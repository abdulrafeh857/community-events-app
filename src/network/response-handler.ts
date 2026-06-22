import {
  createApplicationError,
  mapApiErrorToApplicationError,
  mapHttpStatusToErrorCode,
  isRetryableHttpStatus,
} from '@/network/error-handler';
import type { APIError, APIResponse } from '@/types';

/** Parses a fetch Response body as JSON. Throws ApplicationError on invalid JSON. */
export async function parseJsonResponse<T>(response: Response): Promise<T> {
  const rawBody = await response.text();

  if (rawBody.length === 0) {
    return undefined as T;
  }

  try {
    return JSON.parse(rawBody) as T;
  } catch {
    throw createApplicationError({
      code: 'VALIDATION_ERROR',
      message: 'Received an invalid JSON response from the server.',
      status: response.status,
      retryable: false,
    });
  }
}

/** Unwraps a standard APIResponse envelope and returns the data payload. */
export function unwrapApiResponse<T>(envelope: APIResponse<T>): T {
  if (!envelope.success) {
    throw createApplicationError({
      code: 'VALIDATION_ERROR',
      message: envelope.message ?? 'The request was not successful.',
      retryable: false,
    });
  }

  return envelope.data;
}

/** Handles non-OK HTTP responses by parsing error payloads when available. */
export async function handleHttpError(response: Response): Promise<never> {
  let message = `Request failed with status ${response.status}.`;

  try {
    const body = await parseJsonResponse<{ message?: string; error?: { message?: string } }>(
      response,
    );

    if (typeof body.message === 'string') {
      message = body.message;
    } else if (typeof body.error?.message === 'string') {
      message = body.error.message;
    }
  } catch {
    // Fall back to the default status-based message.
  }

  const code = mapHttpStatusToErrorCode(response.status);

  throw createApplicationError({
    code,
    message,
    status: response.status,
    retryable: isRetryableHttpStatus(response.status),
  });
}

/** Parses an error response body into an APIError when possible. */
export async function parseApiErrorResponse(response: Response): Promise<never> {
  try {
    const body = await parseJsonResponse<APIResponse<never> & { error?: APIError }>(response);

    if (body.error !== undefined) {
      throw mapApiErrorToApplicationError(body.error);
    }

    if (!body.success && body.message !== null) {
      throw createApplicationError({
        code: mapHttpStatusToErrorCode(response.status),
        message: body.message,
        status: response.status,
        retryable: isRetryableHttpStatus(response.status),
      });
    }
  } catch (error) {
    if (isApplicationErrorLike(error)) {
      throw error;
    }
  }

  return handleHttpError(response);
}

function isApplicationErrorLike(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    'message' in error &&
    'retryable' in error
  );
}
