import { createContext, useContext, useEffect, useRef, useState, ReactNode, useCallback } from 'react';
import { AppState } from 'react-native';
import { readLocal, writeLocal } from './storage';
import { SHOP_ITEMS } from './content';
import type { AppData, Draft, Journal, Mood, NourishmentLog, Profile, Settings, WellnessReminder } from './types';

export const dayKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`;
export const emptyData = (): AppData => ({ version: 2, profile: null, journals: [], moods: [], xp: 0, honey: 0, activityDays: [], rewards: [], achievements: [], completed: [], customTasks: [], owned: [], equipped: null, members: [], settings: { night: false, autoNight: true, sound: false, gentle: false, reminders: false, reminderHour: 20, systemNest: false, promptFlavor: '', largeText: false }, draft: null, nourishmentLogs: [], wellnessReminders: [] });
export function streak(days: string[], now = new Date()) {
  const cursor = new Date(now); cursor.setHours(12, 0, 0, 0);
  if (!days.includes(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (days.includes(dayKey(cursor))) { count++; cursor.setDate(cursor.getDate() - 1); }
  return count;
}
function award(data: AppData, key: string, xp: number) {
  if (data.rewards.includes(key)) return data;
  const total = data.xp + xp;
  const days = Array.from(new Set([...data.activityDays, dayKey()]));
  const achievements = new Set(data.achievements);
  const count = streak(days);
  if (count >= 3) achievements.add('streak3');
  if (count >= 7) achievements.add('streak7');
  return { ...data, xp: total, honey: data.honey + Math.floor(total / 100) - Math.floor(data.xp / 100), activityDays: days, rewards: [...data.rewards, key], achievements: [...achievements] };
}
type Store = { data: AppData; ready: boolean; error: string; busy: boolean; today: string; update: (fn: (d: AppData) => AppData) => Promise<void>; setup: (p: Profile) => Promise<void>; settings: (s: Partial<Settings>) => Promise<void>; saveJournal: (j: Journal) => Promise<void>; saveMood: (m: Mood) => Promise<void>; logNourishment: (e: NourishmentLog) => Promise<void>; saveWellnessReminder: (r: WellnessReminder) => Promise<void>; removeWellnessReminder: (id: string) => Promise<void>; complete: (task: string) => Promise<void>; buy: (id: string) => Promise<void>; draft: (d: Draft | null) => Promise<void>; reset: () => Promise<void>; retry: () => void };
const Context = createContext<Store | null>(null);
export function HoneyProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(emptyData);
  const ref = useRef(data); const queue = useRef(Promise.resolve());
  const [ready, setReady] = useState(false); const [error, setError] = useState(''); const [pending, setPending] = useState(0);
  const [today, setToday] = useState(dayKey());
  const load = useCallback(async () => {
    try { const raw = await readLocal('honey_state_v2'); const saved = raw ? JSON.parse(raw) : emptyData(); if (saved.version !== 2) throw new Error('Unsupported local data version.'); if (saved.profile) { const renamed: Record<string, string> = { Zen: 'Rocky', Bolt: 'Sun' }; saved.profile.bear = renamed[saved.profile.bear] || saved.profile.bear; saved.profile.name = renamed[saved.profile.name] || saved.profile.name; } saved.nourishmentLogs = Array.isArray(saved.nourishmentLogs) ? saved.nourishmentLogs : []; saved.wellnessReminders = Array.isArray(saved.wellnessReminders) ? saved.wellnessReminders : []; ref.current = saved; setData(saved); setError(''); setReady(true); }
    catch { setError('Your local data could not be opened. Nothing has been overwritten. Please retry.'); }
  }, []);
  useEffect(() => { void load(); const timer = setInterval(() => setToday(dayKey()), 30000); const subscription = AppState.addEventListener('change', () => setToday(dayKey())); return () => { clearInterval(timer); subscription.remove(); }; }, [load]);
  const update = useCallback((fn: (d: AppData) => AppData) => {
    setPending(n => n + 1);
    const task = queue.current.then(async () => { const next = fn(ref.current); await writeLocal('honey_state_v2', JSON.stringify(next)); ref.current = next; setData(next); setError(''); });
    queue.current = task.catch(() => {});
    return task.catch((e: unknown) => { setError(e instanceof Error ? e.message : 'Could not save locally. Please retry.'); throw e; }).finally(() => setPending(n => n - 1));
  }, []);
  const saveJournal = (journal: Journal) => update(d => {
    if (d.journals.some(j => j.id === journal.id)) return { ...d, draft: null };
    const achievements = new Set([...d.achievements, 'firstJournal']);
    const hour = new Date(journal.createdAt).getHours();
    if (hour >= 20) achievements.add('nightOwl');
    if (hour < 9) achievements.add('earlyBird');
    return award({ ...d, journals: [journal, ...d.journals], achievements: [...achievements], draft: null }, `journal:${journal.id}`, 50);
  });
  const saveMood = (mood: Mood) => update(d => award({ ...d, moods: [mood, ...d.moods] }, `mood:${dayKey()}`, 20));
  const logNourishment = (entry: NourishmentLog) => update(d => ({ ...d, nourishmentLogs: [entry, ...d.nourishmentLogs] }));
  const saveWellnessReminder = (reminder: WellnessReminder) => update(d => {
    const exists = d.wellnessReminders.some(r => r.id === reminder.id);
    const wellnessReminders = exists ? d.wellnessReminders.map(r => r.id === reminder.id ? reminder : r) : [...d.wellnessReminders, reminder];
    return { ...d, wellnessReminders };
  });
  const removeWellnessReminder = (id: string) => update(d => ({ ...d, wellnessReminders: d.wellnessReminders.filter(r => r.id !== id) }));
  const complete = (task: string) => update(d => {
    const day = dayKey(); if (d.completed.some(c => c.task === task && c.day === day)) return d;
    const completed = [...d.completed, { task, day }];
    const achievements = completed.length >= 10 ? Array.from(new Set([...d.achievements, 'selfCare'])) : d.achievements;
    return award({ ...d, completed, achievements }, `task:${day}:${task}`, 10);
  });
  const buy = (id: string) => update(d => {
    const item = SHOP_ITEMS.find(i => i.id === id); if (!item) throw new Error('Unknown item.');
    if (d.owned.includes(id)) return { ...d, equipped: d.equipped === id ? null : id };
    if (d.honey < item.cost) throw new Error('Not enough Honey Drops yet.');
    return { ...d, honey: d.honey - item.cost, owned: [...d.owned, id], equipped: id };
  });
  return <Context.Provider value={{ data, ready, error, busy: pending > 0, today, update, logNourishment, saveWellnessReminder, removeWellnessReminder, setup: p => update(d => ({ ...d, profile: p })), settings: s => update(d => ({ ...d, settings: { ...d.settings, ...s } })), saveJournal, saveMood, complete, buy, draft: draft => update(d => ({ ...d, draft })), reset: () => update(() => emptyData()), retry: () => { void load(); } }}>{children}</Context.Provider>;
}
export function useHoney() { const value = useContext(Context); if (!value) throw new Error('HoneyProvider missing'); return value; }