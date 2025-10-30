import { ApiClient } from '../services/apiClient';
import { Challenge } from '../state/types';

const client = new ApiClient({ baseUrl: (globalThis as any).APP_API_BASE_URL || 'http://localhost:3000' });

export const ChallengesService = {
  async list(): Promise<Challenge[]> { return client.request<Challenge[]>('/challenges') },
  async register(id: string): Promise<{ ok: true }> { return client.request(/challenges//register, 'POST') },
  async submit(id: string, payload: Record<string, unknown>): Promise<{ ok: true }> {
    return client.request(/challenges//submit, 'POST', payload);
  },
  async history(userId: string): Promise<Challenge[]> { return client.request<Challenge[]>(/users//challenges) },
};
