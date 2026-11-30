import { Platform } from 'react-native';

async function notifications() {
  return import('expo-notifications');
}

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const N = await notifications();
  const existing = await N.getPermissionsAsync();
  if (existing.granted) return true;
  const requested = await N.requestPermissionsAsync();
  return requested.granted;
}

export async function scheduleLocalPillReminder(id: string, title: string, time: string): Promise<void> {
  if (Platform.OS === 'web') throw new Error('Local notifications are available in the installed mobile app, not browser preview.');
  const match = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!match) throw new Error('Use a 24-hour time like 09:00.');
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) throw new Error('Choose a time between 00:00 and 23:59.');
  const N = await notifications();
  N.setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }) });
  if (Platform.OS === 'android') await N.setNotificationChannelAsync('pill-reminders', { name: 'Pill reminders', importance: N.AndroidImportance.DEFAULT, sound: null });
  await N.scheduleNotificationAsync({ content: { title: 'A gentle reminder', body: title, data: { source: 'honeypot', kind: 'pill', id } }, trigger: { type: N.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: 'pill-reminders' } });
}

export async function cancelLocalReminder(id: string): Promise<void> {
  if (Platform.OS === 'web') return;
  const N = await notifications();
  const scheduled = await N.getAllScheduledNotificationsAsync();
  const matches = scheduled.filter(n => n.content.data?.kind === 'pill' && n.content.data?.id === id);
  await Promise.all(matches.map(n => N.cancelScheduledNotificationAsync(n.identifier)));
}
