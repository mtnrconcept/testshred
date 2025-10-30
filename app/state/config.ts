export type RuntimeConfig = {
  apiBaseUrl: string;
  authProviders: Array<'google' | 'apple'>;
};

export const config: RuntimeConfig = {
  apiBaseUrl: process.env.APP_API_BASE_URL || 'http://localhost:3000',
  authProviders: ['google', 'apple'],
};
