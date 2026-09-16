import { Redirect, Tabs } from 'expo-router';
import { useTheme } from '@/src/theme';
import { useHoney } from '@/src/store';
import { Icon } from '@/src/components/ui';
export default function TabsLayout() {
  const { colors } = useTheme(); const { data } = useHoney();
  if (!data.profile) return <Redirect href="/onboarding" />;
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.brandPrimary, tabBarInactiveTintColor: colors.muted, tabBarStyle: { backgroundColor: colors.surfaceSecondary, borderTopColor: colors.border, minHeight: 66 }, tabBarLabelStyle: { fontSize: 11, fontWeight: '600' }, tabBarItemStyle: { paddingTop: 7, paddingBottom: 5 } }}>
    <Tabs.Screen name="index" options={{ title: 'Clearing', tabBarButtonTestID: 'tab-clearing', tabBarIcon: ({ color }) => <Icon name="home" color={color} /> }} />
    <Tabs.Screen name="journal" options={{ title: 'Journal', tabBarButtonTestID: 'tab-journal', tabBarIcon: ({ color }) => <Icon name="book-open" color={color} /> }} />
    <Tabs.Screen name="exercises" options={{ title: 'Self-care', tabBarButtonTestID: 'tab-self-care', tabBarIcon: ({ color }) => <Icon name="feather" color={color} /> }} />
    <Tabs.Screen name="shop" options={{ title: 'Bear Shop', tabBarButtonTestID: 'tab-shop', tabBarIcon: ({ color }) => <Icon name="shopping-bag" color={color} /> }} />
    <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarButtonTestID: 'tab-settings', tabBarIcon: ({ color }) => <Icon name="sliders" color={color} /> }} />
  </Tabs>;
}