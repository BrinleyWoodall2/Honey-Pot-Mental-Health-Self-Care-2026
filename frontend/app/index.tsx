import { Redirect } from 'expo-router';

export default function Index() {
  // Instantly redirect from the root "/" to your home tab "/(tabs)"
  return <Redirect href="/(tabs)" />;
}
