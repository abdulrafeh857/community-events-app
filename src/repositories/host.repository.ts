import { ENDPOINTS } from '@/api/endpoints';
import type { ApiClient } from '@/api/client';
import type { Host } from '@/models/host';
import type { APIResponse } from '@/types';
import type { HostApiResponse } from '@/services/api/types';
import { mapHostApiToDomain } from '@/services/mappers';
import { unwrapApiResponse } from '@/network/response-handler';

/** Contract for host data access. */
export type HostRepository = {
  getHostById: (hostId: string) => Promise<Host>;
};

/** Creates a host repository backed by the HTTP API client. */
export function createHostRepository(client: ApiClient): HostRepository {
  return {
    async getHostById(hostId) {
      const response = await client.get<APIResponse<HostApiResponse>>(ENDPOINTS.hostById(hostId));
      return mapHostApiToDomain(unwrapApiResponse(response));
    },
  };
}
