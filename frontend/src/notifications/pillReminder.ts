import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

export interface PillReminderItem {
  id: string;
  name: string;
  time: string;
  frequency: 'daily' | 'every_other_day' | 'weekly';
  cycleLinked: boolean;
  cyclePhase?: 'follicular' | 'ovulation' | 'luteal' | 'menstrual';
  enabled: boolean;
}

const STORAGE_KEY = 'honey_pill_reminders';

export async function getPillReminders(): Promise<PillReminderItem[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to load pill reminders', e);
    return [];
  }
}

export async function savePillReminder(reminder: PillReminderItem): Promise<PillReminderItem[]> {
  try {
    const current = await getPillReminders();
    const existingIndex = current.findIndex(r => r.id === reminder.id);
    let updated: PillReminderItem[];

    if (existingIndex >= 0) {
      updated = current.map(r => r.id === reminder.id ? reminder : r);
    } else {
      updated = [...current, reminder];
    }

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to save pill reminder', e);
    return [];
  }
}

export async function deletePillReminder(id: string): Promise<PillReminderItem[]> {
  try {
    const current = await getPillReminders();
    const updated = current.filter(r => r.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to delete pill reminder', e);
    return [];
  }
}
