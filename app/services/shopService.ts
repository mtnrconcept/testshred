import { ApiClient } from '../services/apiClient';
import { Product, Order } from '../state/types';

const client = new ApiClient({ baseUrl: (globalThis as any).APP_API_BASE_URL || 'http://localhost:3000' });

export const ShopService = {
  async list(): Promise<Product[]> { return client.request('/products') },
  async get(id: string): Promise<Product> { return client.request(/products/) },
};

export const OrdersService = {
  async listMine(): Promise<Order[]> { return client.request('/me/orders') },
};

export const Checkout = {
  async start(productId: string, variantId?: string): Promise<{ redirectUrl: string }> {
    return client.request('/checkout', 'POST', { productId, variantId });
  },
};
