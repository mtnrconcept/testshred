export type AuditEvent = {
  type: 'login' | 'create_spot' | 'post_create' | 'checkout_start' | 'checkout_complete' | 'campaign_create';
  userId?: string;
  metadata?: Record<string, unknown>;
  at?: string;
};

export function logAudit(event: AuditEvent) {
  const payload = { ...event, at: event.at || new Date().toISOString() };
  // placeholder: route to console; replace with real sink later
  // eslint-disable-next-line no-console
  console.info('[audit]', JSON.stringify(payload));
}
