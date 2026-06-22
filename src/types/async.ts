import type { ApplicationError } from '@/models/error';

/** Lifecycle status for async operations across the application. */
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error' | 'refreshing';

/** Subset of async statuses that represent an in-flight or pending operation. */
export type LoadingState = Extract<AsyncStatus, 'idle' | 'loading' | 'refreshing'>;

/** Alias for general operation status tracking. */
export type Status = AsyncStatus;

/**
 * Discriminated union for async data fetching and mutations.
 * Designed to power future Context and store implementations.
 */
export type AsyncState<T, E = ApplicationError> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: E }
  | { status: 'refreshing'; data: T };

/** Returns true when async state represents an active load. */
export function isAsyncLoading<T, E>(state: AsyncState<T, E>): state is { status: 'loading' } {
  return state.status === 'loading';
}

/** Returns true when async state has successfully resolved data. */
export function isAsyncSuccess<T, E>(
  state: AsyncState<T, E>,
): state is { status: 'success'; data: T } | { status: 'refreshing'; data: T } {
  return state.status === 'success' || state.status === 'refreshing';
}

/** Returns true when async state represents a failed operation. */
export function isAsyncError<T, E>(
  state: AsyncState<T, E>,
): state is { status: 'error'; error: E } {
  return state.status === 'error';
}
