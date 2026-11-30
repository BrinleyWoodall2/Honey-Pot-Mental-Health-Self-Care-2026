import { useState } from 'react';
import { View } from 'react-native';
import { useHoney, uid } from '../store';
import type { WellnessReminder } from '../types';
import { Button, Card, Chip, Field, Icon, layout, T } from './ui';

export function PillReminders() {
  const { data, saveWellnessReminder, removeWellnessReminder, busy } = useHoney();
  const [name, setName] = useState('');
  const [time, setTime] = useState('09:00');
  const [notes, setNotes] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const pills = data.wellnessReminders.filter(r => r.type === 'pill');

  const add = async () => {
    if (!name.trim()) { setMessage('Give your medication or supplement a name first.'); return; }
    if (!/^\d{1,2}:\d{2}$/.test(time.trim())) { setMessage('Use a 24-hour time like 09:00.'); return; }
    const reminder: WellnessReminder = { id: uid(), type: 'pill', enabled: true, time: time.trim(), label: name.trim(), medicationName: name.trim() };
    await saveWellnessReminder(reminder);
    setName(''); setNotes('');
    setMessage(`${reminder.label} saved on this device only.`);
  };

  return <Card><View style={layout.row}><Icon name="clock" size={24} /><View style={layout.grow}><T id="pill-reminders-heading" kind="heading">Pill reminders</T></View></View><T id="pill-reminders-note" kind="caption">Optional local reminders for medication or supplements. Everything stays on this device — nothing is sent anywhere, and no medical advice is given.</T>
    {pills.length > 0 && <View style={layout.gap}>{pills.map(reminder => <View key={reminder.id} style={layout.gap}><View style={layout.between}><T id={`pill-reminder-${reminder.id}-name`} kind="label">{reminder.medicationName || reminder.label} · {reminder.time}</T><T id={`pill-reminder-${reminder.id}-enabled`} kind="caption">{reminder.enabled ? 'On' : 'Off'}</T></View><View style={layout.wrap}><Chip id={`pill-reminder-${reminder.id}-toggle`} label={reminder.enabled ? 'Turn off' : 'Turn on'} selected={false} onPress={() => saveWellnessReminder({ ...reminder, enabled: !reminder.enabled })} /><Chip id={`pill-reminder-${reminder.id}-notes-toggle`} label={reminder.cycleEffectNotes ? 'Hide cycle notes' : 'Add cycle notes'} selected={!!reminder.cycleEffectNotes} onPress={() => setOpenId(openId === reminder.id ? null : reminder.id)} /><Chip id={`pill-reminder-${reminder.id}-remove`} label="Remove" selected={false} onPress={() => removeWellnessReminder(reminder.id)} /></View>{openId === reminder.id && <Field id={`pill-reminder-${reminder.id}-cycle-notes`} label="Personal Cycle & Mood Effect Notes" placeholder="What you have noticed for yourself…" value={reminder.cycleEffectNotes || ''} onChangeText={value => saveWellnessReminder({ ...reminder, cycleEffectNotes: value })} multiline maxLength={5000} />}</View>)}</View>}
    <Field id="pill-medication-name" label="Medication or supplement name" placeholder="e.g. Vitamin D" value={name} onChangeText={setName} maxLength={120} /><Field id="pill-time" label="Time (24-hour)" placeholder="09:00" value={time} onChangeText={setTime} maxLength={5} /><Button id="pill-reminder-add" title="Save pill reminder" icon="plus" loading={busy} onPress={add} />
    {!!message && <T id="pill-reminder-message" kind="caption">{message}</T>}
  </Card>;
}
