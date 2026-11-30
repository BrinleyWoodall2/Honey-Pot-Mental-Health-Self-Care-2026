import { Redirect } from 'expo-router';

import { useApp } from '@/store/AppStore';

export default function Index() {
  const { state, hydrated } = useApp();

  if (!hydrated) return null;
  if (!state.profile.onboarded) return <Redirect href="/onboarding" />;
  return <Redirect href="/(tabs)" />;
}
