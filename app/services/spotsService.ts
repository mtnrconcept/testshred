import { ApiClient } from '../services/apiClient';
import { Spot, validateSpot, Post } from '../state/types';

const client = new ApiClient({ baseUrl: (globalThis as any).APP_API_BASE_URL || 'http://localhost:3000' });

export const SpotsService = {
  async list(): Promise<Spot[]> { return client.request<Spot[]>('/spots') },
  async get(id: string): Promise<Spot> { return client.request<Spot>(/spots/) },
  async create(input: Partial<Spot>): Promise<Spot> {
    if (!validateSpot(input)) throw new Error('Invalid spot');
    return client.request<Spot>('/spots', 'POST', input);
  },
};

export const PostsService = {
  async create(input: Partial<Post>): Promise<Post> {
    if (!input?.authorId || !input?.text) throw new Error('Invalid post');
    return client.request<Post>('/posts', 'POST', input);
  },
  async bySpot(spotId: string): Promise<Post[]> { return client.request<Post[]>(/spots//posts) },
};
