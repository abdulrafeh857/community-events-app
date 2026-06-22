/** Supported HTTP methods for the API client. */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Request configuration for the API client. */
export type RequestConfig = {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: unknown;
  timeoutMs?: number;
};

/** Transforms outgoing requests before they are sent. */
export type RequestInterceptor = (
  url: string,
  init: RequestInit,
) => RequestInit | Promise<RequestInit>;

/** Transforms incoming responses before they are parsed. */
export type ResponseInterceptor = (response: Response) => Response | Promise<Response>;
