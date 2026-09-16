import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { SQLiteDatabase } from 'expo-sqlite';
let database: Promise<SQLiteDatabase> | undefined;
async function db() {
  if (!database) database = (async () => {
    const SQLite = await import('expo-sqlite');
    const connection = await SQLite.openDatabaseAsync('honeypot.db');
    await connection.execAsync('PRAGMA journal_mode = WAL; CREATE TABLE IF NOT EXISTS local_state (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);');
    return connection;
  })();
  return database;
}
export async function readLocal(key: string) {
  if (Platform.OS === 'web') return AsyncStorage.getItem(key);
  const result = await (await db()).getFirstAsync<{ value: string }>('SELECT value FROM local_state WHERE key = ?', key);
  return result?.value ?? null;
}
export async function writeLocal(key: string, value: string) {
  if (Platform.OS === 'web') return AsyncStorage.setItem(key, value);
  await (await db()).runAsync('INSERT INTO local_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value', key, value);
}