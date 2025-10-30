import { ApiClient } from '../services/apiClient';

const client = new ApiClient({ baseUrl: (globalThis as any).APP_API_BASE_URL || 'http://localhost:3000' });

export const SponsorService = {
  async listCampaigns() { return client.request('/sponsor/campaigns') },
  async createCampaign(input: Record<string, unknown>) { return client.request('/sponsor/campaigns', 'POST', input) },
  async analyticsOverview(params?: Record<string, unknown>) { return client.request('/sponsor/analytics', 'GET') },
};
