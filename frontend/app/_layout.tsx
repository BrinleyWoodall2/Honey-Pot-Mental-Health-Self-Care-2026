import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ErrorBoundary } from '@/src/components/error-boundary';
import { HoneyProvider, useHoney } from '@/src/store';
import { ThemeContext, themes } from '@/src/theme';
import { Button, T } from '@/src/components/ui';
import { SoundEffects } from '@/src/components/sound-effects';
function HoneyApp() {
  const { ready, error, retry, data } = useHoney();
  const [hour, setHour] = useState(new Date().getHours());
  useEffect(() => { const timer = setInterval(() => setHour(new Date().getHours()), 30000); return () => clearInterval(timer); }, []);
  const night = data.settings.autoNight === true ? hour >= 20 || hour < 6 : data.settings.night;
  const scheme = data.profile && night ? 'dark' : 'light';
  return <ThemeContext.Provider value={scheme}><StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />{!ready ? <View style={{ flex: 1, padding: 32, gap: 20, justifyContent: 'center', backgroundColor: themes[scheme].surface }}>{error ? <><T id="storage-load-error">{error}</T><Button id="storage-retry" title="Retry opening local data" onPress={retry} /></> : <ActivityIndicator testID="app-loading" color={themes[scheme].brandPrimary} />}</View> : <><SoundEffects /><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: themes[scheme].surface } }}><Stack.Screen name="(tabs)" /><Stack.Screen name="journal-entry" options={{ presentation: 'modal' }} /><Stack.Screen name="mood-log" options={{ presentation: 'modal' }} /><Stack.Screen name="exercise/[id]" options={{ presentation: 'fullScreenModal' }} /></Stack></>}</ThemeContext.Provider>;
}
export default function RootLayout() { return <ErrorBoundary><GestureHandlerRootView style={{ flex: 1 }}><SafeAreaProvider><HoneyProvider><HoneyApp /></HoneyProvider></SafeAreaProvider></GestureHandlerRootView></ErrorBoundary>; }