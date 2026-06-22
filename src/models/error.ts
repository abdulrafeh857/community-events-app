/** Standardized application error codes for consistent error handling. */
export type ApplicationErrorCode =
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'VALIDATION_ERROR'
  | 'SERVER_ERROR'
  | 'UNKNOWN';

/** Domain-level error consumed by UI error states and async state machines. */
export type ApplicationError = {
  code: ApplicationErrorCode;
  message: string;
  /** HTTP status when the error originated from an API response. Null otherwise. */
  status: number | null;
  retryable: boolean;
  timestamp: Date;
};
