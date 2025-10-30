export type SubscriptionTier = 'free-ride' | 'shred-pass' | 'pro-loc' | 'brand-crew';

export type UserRole = 'rider' | 'sponsor' | 'admin' | 'cm';

export interface User {
  id: string;
  email?: string;
  roles: UserRole[];
  subscriptionTier: SubscriptionTier;
  preferences: Record<string, unknown>;
}

export interface RiderProfile {
  userId: string;
  avatarUrl?: string;
  coverUrl?: string;
  bio?: string;
  skills: string[];
  badges: string[];
}

export type ModerationStatus = 'visible' | 'masked' | 'removed';

export interface SpotMedia {
  url: string;
  type: 'image' | 'video';
}

export interface Spot {
  id: string;
  title: string;
  location: { lat: number; lon: number };
  media: SpotMedia[];
  createdBy: string;
  status: ModerationStatus;
}

export interface Post {
  id: string;
  authorId: string;
  text: string;
  media: SpotMedia[];
  mentions: string[];
  spotId?: string;
  createdAt: string;
}

export interface Challenge {
  id: string;
  title: string;
  rules: string;
  period: { start: string; end: string };
  participants: string[];
  winners: string[];
  badgeIds: string[];
}

export interface Conversation {
  id: string;
  participantIds: string[];
  lastMessageAt?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  media?: SpotMedia[];
  readBy: string[];
  sentAt: string;
}

export interface Notification {
  id: string;
  type: string;
  userId: string;
  payload: Record<string, unknown>;
  read: boolean;
  createdAt: string;
}

export interface ProductVariant { id: string; name: string; price: number; stock: number }
export interface Product { id: string; title: string; variants: ProductVariant[]; rating?: number }

export interface OrderItem { productId: string; variantId?: string; quantity: number; unitPrice: number }
export interface Order { id: string; buyerId: string; items: OrderItem[]; total: number; status: 'pending' | 'paid' | 'cancelled' }

export interface Campaign { id: string; sponsorId: string; objective: string; targeting: Record<string, unknown>; budget: number; status: string }
export interface Spotlight { id: string; campaignId: string; assets: string[]; schedule: { start: string; end: string }; status: string }

export interface Opportunity { id: string; type: 'challenge' | 'event' | 'call'; pipelineStage: string; ownerId: string }
export interface Event { id: string; title: string; start: string; end: string; location?: string }
export interface Badge { id: string; title: string; criteria: string; iconUrl?: string }

export function validateSpot(input: Partial<Spot>): input is Spot {
  return !!(
    input &&
    typeof input.title === 'string' &&
    input.location && typeof input.location.lat === 'number' && typeof input.location.lon === 'number'
  );
}
