import { apiClient } from '../client/apiClient';

export type HealthResponse = {
  status: string;
  service: string;
  timestamp: string;
};

export const healthApi = {
  check: async (): Promise<HealthResponse> => {
    const response = await apiClient.get<HealthResponse>('/api/health');
    return response.data;
  },
};