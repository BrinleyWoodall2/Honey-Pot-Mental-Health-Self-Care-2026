import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useHoney, uid } from '@/src/store';
import { Button, Card, Field, Screen, T } from '@/src/components/ui';
import { MoodPicker } from '@/src/components/mood-picker';
export default function MoodLog() {
  const { saveMood, busy, data, today } = useHoney(); const router = useRouter(); const [score, setScore] = useState(0); const [note, setNote] = useState(''); const [saved, setSaved] = useState(false);
  const alreadyRewarded = data.rewards.includes(`mood:${today}`);
  const save = async () => { await saveMood({ id: uid(), createdAt: new Date().toISOString(), score, note: note.trim() }); setSaved(true); };
  return <Screen id="mood" title={saved ? 'A moment for you.' : 'How’s your inner weather?'} subtitle="A gentle check-in" back>{saved ? <><Card><T id="mood-save-confirmation" kind="heading">Your {score}/10 check-in is saved.</T><T id="mood-save-detail">Thank you for noticing how you feel. Every feeling belongs here.</T></Card><Button id="mood-done" title="Back to my clearing" onPress={() => router.replace('/(tabs)')} /></> : <><Card><MoodPicker id="mood-score" value={score} onChange={setScore} /></Card><Field id="mood-note" label="Anything you want to notice? (optional)" placeholder="A word, a feeling, a little moment…" value={note} onChangeText={setNote} multiline maxLength={2000} /><T id="mood-reward-note" kind="caption">{data.settings.gentle ? 'Saved only on this device.' : alreadyRewarded ? 'You’ve earned today’s check-in XP. You can still record any changes.' : 'Your first check-in today earns 20 XP. No mood is worth more than another.'}</T><Button id="mood-save" title="Save my check-in" icon="check" disabled={!score} loading={busy} onPress={save} /></>}</Screen>;
}