import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Automatically locks onto your nested tab groupings */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
