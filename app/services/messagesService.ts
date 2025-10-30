import { ApiClient } from '../services/apiClient';
import { Conversation, Message } from '../state/types';

const client = new ApiClient({ baseUrl: (globalThis as any).APP_API_BASE_URL || 'http://localhost:3000' });

export const MessagesService = {
  async conversations(): Promise<Conversation[]> { return client.request('/conversations') },
  async list(conversationId: string): Promise<Message[]> { return client.request(/conversations//messages) },
  async send(conversationId: string, body: string): Promise<Message> { return client.request(/conversations//messages, 'POST', { body }) },
  async markRead(conversationId: string, messageId: string): Promise<{ ok: true }> { return client.request(/conversations//read/, 'POST') },
};
