import { z } from 'zod';
import { Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import type { AppData, Member } from './types';
const short = z.string().max(200); const body = z.string().max(20000); const id = z.string().min(1).max(100);
const date = z.string().refine(s => Number.isFinite(Date.parse(s)), 'Invalid date');
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(s => Number.isFinite(Date.parse(s)));
const score = z.number().int().min(1).max(10); const count = z.number().int().nonnegative().max(100000000);
const strings = z.array(short).max(50000); const unblend = z.object({ nearest: body, present: body, farther: body });
const fronting = z.enum(['fronting','co-fronting','passive_influence','blurry']).optional();
const journal = z.object({ id, createdAt: date, title: short, body: body.min(1), moodBefore: score, moodAfter: score, delta: z.number().int().min(-9).max(9), tags: z.array(short).max(100), focus: z.array(short).max(100), prompt: z.string().max(5000), promptSource: z.enum(['local','gemini']).optional(), promptModel: short.optional(), author: short, frontingStatus: fronting, introjectContext: z.string().max(2000).optional(), unblend, nestNote: body }).refine(j => j.delta === j.moodAfter - j.moodBefore, 'Mood delta does not match');
const draft = z.object({ id, title: short, body, moodBefore: z.number().int().min(0).max(10), moodAfter: z.number().int().min(0).max(10), tags: z.array(short).max(100), author: short, frontingStatus: fronting, introjectContext: z.string().max(2000).optional(), unblend, nestNote: body, step: z.number().int().min(0).max(2), geminiPrompt: z.string().max(1200).optional(), geminiModel: short.optional() });
const state = z.object({ version: z.literal(2), profile: z.object({ bear: z.enum(['Zen', 'Sage', 'Sun', 'Rocky', 'Bolt']), name: z.string().trim().min(1).max(80), focus: z.array(short).min(1).max(100), therapy: short, createdAt: date }).nullable(), journals: z.array(journal).max(10000), moods: z.array(z.object({ id, createdAt: date, score, note: body })).max(50000), xp: count, honey: count, activityDays: z.array(day).max(50000), rewards: z.array(z.string().max(500)).max(100000), achievements: strings, completed: z.array(z.object({ task: short, day })).max(100000), customTasks: strings, owned: z.array(z.enum(['wildflower', 'starlight', 'honeyheart'])).max(3), equipped: z.enum(['wildflower', 'starlight', 'honeyheart']).nullable(), members: z.array(z.object({ id, name: z.string().trim().min(1).max(80) })).max(500), settings: z.object({ night: z.boolean(), autoNight: z.boolean().optional(), sound: z.boolean(), gentle: z.boolean(), reminders: z.boolean(), reminderHour: z.number().int().min(0).max(23), systemNest: z.boolean(), promptFlavor: z.string().max(1000), largeText: z.boolean() }), draft: draft.nullable(), nourishmentLogs: z.array(z.object({ id, timestamp: date, entryType: z.enum(['meal','snack','hydration']), notes: z.string().max(2000).optional(), moodOrEnergyAfter: z.number().int().min(1).max(10).optional() })).max(100000).default([]), wellnessReminders: z.array(z.object({ id, type: z.enum(['pill','wellness']), enabled: z.boolean(), time: z.string().max(10), label: z.string().max(120), medicationName: z.string().max(200).optional(), cycleEffectNotes: z.string().max(5000).optional() })).max(1000).default([]) });
function parse(text: string): unknown { if (text.length > 8000000) throw new Error('This file is too large. The limit is 8 MB.'); try { return JSON.parse(text); } catch { throw new Error('That isn’t valid JSON. Your current data has not changed.'); } }
export function parseBackup(text: string): AppData {
  const result = z.object({ app: z.literal('HoneyPot'), version: z.literal(2), exportedAt: date, data: state }).safeParse(parse(text));
  if (!result.success) throw new Error('This is not a supported Honey Pot v2 backup, or some values are invalid. Nothing was replaced.');
  const d = result.data.data;
  for (const values of [d.journals.map(j => j.id), d.moods.map(m => m.id), d.members.map(m => m.id), d.owned, d.rewards]) if (new Set(values).size !== values.length) throw new Error('This backup contains duplicate records. Nothing was replaced.');
  if (d.equipped && !d.owned.includes(d.equipped)) throw new Error('The equipped charm is not owned. Nothing was replaced.');
  if (d.honey > Math.floor(d.xp / 100)) throw new Error('Honey balance is inconsistent with progress. Nothing was replaced.');
  const profile = d.profile ? { ...d.profile, bear: d.profile.bear === 'Zen' ? 'Rocky' : d.profile.bear === 'Bolt' ? 'Sun' : d.profile.bear, name: d.profile.name === 'Zen' ? 'Rocky' : d.profile.name === 'Bolt' ? 'Sun' : d.profile.name } : null;
  return { ...d, profile, settings: { ...d.settings, reminders: false } };
}
export function exportBackup(data: AppData) { return JSON.stringify({ app: 'HoneyPot', version: 2, exportedAt: new Date().toISOString(), data }, null, 2); }
export function parseMembers(text: string): Member[] {
  const raw = parse(text); const object = raw && typeof raw === 'object' ? raw as Record<string, unknown> : {};
  const list = Array.isArray(raw) ? raw : object.members || (object.system as Record<string, unknown> | undefined)?.members;
  const result = z.array(z.object({ id: z.union([z.string(), z.number()]).optional(), name: z.string().trim().min(1).max(80), display_name: z.string().max(80).nullable().optional() })).min(1).max(500).safeParse(list);
  if (!result.success) throw new Error('Choose JSON with a members array containing names (up to 500). No data was changed.');
  const members = result.data.map((m, i) => ({ id: String(m.id ?? `import-${i}`).replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 100) || `import-${i}`, name: m.display_name?.trim() || m.name }));
  if (new Set(members.map(m => m.id)).size !== members.length) throw new Error('Member IDs must be unique. No data was changed.');
  // Explicit allowlist: tokens, avatars, descriptions and other export fields are discarded.
  return members;
}
export async function pickJson(): Promise<string | null> {
  const result = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'text/plain'], copyToCacheDirectory: true, multiple: false });
  if (result.canceled) return null; const asset = result.assets[0];
  if ((asset.size || 0) > 8000000) throw new Error('Choose a JSON file smaller than 8 MB.');
  if (Platform.OS === 'web') { if (asset.file) return asset.file.text(); throw new Error('Use the paste JSON field for this browser.'); }
  const { File } = await import('expo-file-system'); return new File(asset.uri).text();
}
export async function shareTextFile(text: string, name: string, mimeType: string) {
  if (Platform.OS === 'web') throw new Error('File sharing is available in the mobile app. Here you can copy the preview below.');
  const Sharing = await import('expo-sharing'); if (!await Sharing.isAvailableAsync()) throw new Error('File sharing is unavailable on this device. Use Copy instead.');
  const { File, Paths } = await import('expo-file-system'); const file = new File(Paths.cache, name); file.create({ overwrite: true }); file.write(text);
  try { await Sharing.shareAsync(file.uri, { mimeType, dialogTitle: 'Save your private Honey Pot backup' }); } finally { if (file.exists) file.delete(); }
}
export function exportCsv(data: AppData) {
  const cell = (v: string | number) => { let text = String(v); if (/^[=+@\-\t\r]/.test(text)) text = `'${text}`; return `"${text.replace(/"/g, '""')}"`; };
  const rows: (string | number)[][] = [['date', 'type', 'title', 'mood_before', 'mood_after', 'delta', 'author', 'text'], ...data.journals.map(j => [j.createdAt, 'journal', j.title, j.moodBefore, j.moodAfter, j.delta, j.author, j.body]), ...data.moods.map(m => [m.createdAt, 'check-in', '', '', m.score, '', '', m.note])];
  return rows.map(row => row.map(cell).join(',')).join('\n');
}