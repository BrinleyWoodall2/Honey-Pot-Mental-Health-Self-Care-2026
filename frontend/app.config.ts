import type { ConfigContext, ExpoConfig } from 'expo/config';
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name || 'Honey Pot',
  slug: config.slug || 'frontend',
  extra: { ...config.extra, backendUrl: process.env.EXPO_PUBLIC_BACKEND_URL },
});