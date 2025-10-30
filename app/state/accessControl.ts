export type Tier = 'free-ride' | 'shred-pass' | 'pro-loc' | 'brand-crew';

export function canAccess(tier: Tier, required: Tier): boolean {
  const order: Tier[] = ['free-ride', 'shred-pass', 'pro-loc', 'brand-crew'];
  return order.indexOf(tier) >= order.indexOf(required);
}
