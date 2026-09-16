import { Platform } from 'react-native';
async function notifications() { return import('expo-notifications'); }
export async function configureReminder(enabled: boolean, hour: number) {
  if (Platform.OS === 'web') { if (enabled) throw new Error('Local reminders are available in the installed iOS/Android app, not browser preview.'); return; }
  const N = await notifications();
  const existing = (await N.getAllScheduledNotificationsAsync()).filter(n => n.content.data?.source === 'honeypot');
  if (enabled) {
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) throw new Error('Choose an hour from 0 to 23.');
    if (Platform.OS === 'android') await N.setNotificationChannelAsync('gentle-reminders', { name: 'Gentle self-care reminders', importance: N.AndroidImportance.DEFAULT, sound: null });
    const permission = await N.getPermissionsAsync();
    if (!permission.granted && !(await N.requestPermissionsAsync()).granted) throw new Error('Notifications were not enabled. You can allow them in your device settings.');
    N.setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }) });
    await N.scheduleNotificationAsync({ content: { title: 'A little moment of care', body: 'Small steps are still progress. Your clearing is here whenever you’re ready.', data: { source: 'honeypot' } }, trigger: { type: N.SchedulableTriggerInputTypes.DAILY, hour, minute: 0, channelId: 'gentle-reminders' } });
  }
  await Promise.all(existing.map(n => N.cancelScheduledNotificationAsync(n.identifier)));
}