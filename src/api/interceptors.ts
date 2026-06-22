import type { RequestInterceptor, ResponseInterceptor } from './types';

const requestInterceptors: RequestInterceptor[] = [];
const responseInterceptors: ResponseInterceptor[] = [];

/** Registers a request interceptor executed before each API call. */
export function addRequestInterceptor(interceptor: RequestInterceptor): void {
  requestInterceptors.push(interceptor);
}

/** Registers a response interceptor executed after each API response. */
export function addResponseInterceptor(interceptor: ResponseInterceptor): void {
  responseInterceptors.push(interceptor);
}

/** Applies all registered request interceptors in registration order. */
export async function applyRequestInterceptors(
  url: string,
  init: RequestInit,
): Promise<RequestInit> {
  let currentInit = init;

  for (const interceptor of requestInterceptors) {
    currentInit = await interceptor(url, currentInit);
  }

  return currentInit;
}

/** Applies all registered response interceptors in registration order. */
export async function applyResponseInterceptors(response: Response): Promise<Response> {
  let currentResponse = response;

  for (const interceptor of responseInterceptors) {
    currentResponse = await interceptor(currentResponse);
  }

  return currentResponse;
}

/** Default JSON headers applied to every request. */
export const defaultJsonRequestInterceptor: RequestInterceptor = (_url, init) => ({
  ...init,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...init.headers,
  },
});

addRequestInterceptor(defaultJsonRequestInterceptor);
