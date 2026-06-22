import { API_CONFIG, type ApiConfig } from '@/config/api';
import { applyRequestInterceptors, applyResponseInterceptors } from '@/api/interceptors';
import { normalizeError } from '@/network/error-handler';
import { parseApiErrorResponse, parseJsonResponse } from '@/network/response-handler';

import type { HttpMethod, RequestConfig } from './types';

export type ApiClientConfig = Pick<ApiConfig, 'baseUrl' | 'timeoutMs'>;

/** Builds a URL query string from optional parameters. */
export function buildQueryString(
  params: Record<string, string | number | boolean | undefined>,
): string {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      searchParams.append(key, String(value));
    }
  }

  const query = searchParams.toString();
  return query.length > 0 ? `?${query}` : '';
}

/** Reusable HTTP client built on native fetch with timeout and error normalization. */
export class ApiClient {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;

  constructor(config: ApiClientConfig = API_CONFIG) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.timeoutMs = config.timeoutMs;
  }

  async get<T>(
    path: string,
    query?: Record<string, string | number | boolean | undefined>,
  ): Promise<T> {
    const queryString = query !== undefined ? buildQueryString(query) : '';
    return this.request<T>(`${path}${queryString}`, { method: 'GET' });
  }

  async post<T>(
    path: string,
    body?: unknown,
    config?: Omit<RequestConfig, 'method' | 'body'>,
  ): Promise<T> {
    return this.request<T>(path, { ...config, method: 'POST', body });
  }

  async request<T>(path: string, config: RequestConfig = {}): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const method: HttpMethod = config.method ?? 'GET';
    const timeoutMs = config.timeoutMs ?? this.timeoutMs;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const init: RequestInit = {
      method,
      headers: config.headers,
      signal: controller.signal,
    };

    if (config.body !== undefined) {
      init.body = JSON.stringify(config.body);
    }

    try {
      const interceptedInit = await applyRequestInterceptors(url, init);
      const rawResponse = await fetch(url, interceptedInit);
      const response = await applyResponseInterceptors(rawResponse);

      if (!response.ok) {
        await parseApiErrorResponse(response);
      }

      return await parseJsonResponse<T>(response);
    } catch (error) {
      throw normalizeError(error);
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

/** Default shared API client instance. */
export const apiClient = new ApiClient();
