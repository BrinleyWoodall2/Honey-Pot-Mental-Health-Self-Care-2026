import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { Card, Chip, EmptyState, Field, PrimaryButton, ScaleRow, SectionTitle } from '@/components/Ui';
import { colors, radii, spacing, type } from '@/constants/theme';
import { Wing } from '@/constants/types';
import { WINGS } from '@/lib/symphony';
import { useApp, wingFor } from '@/store/AppStore';

const MASK_TAGS = [
  'Small talk',
  'Work mode',
  'Being fine',
  'Asking for help',
  'Around people',
  'On the phone',
  'Social media',
  'Family',
  'Medical',
  'Just being polite',
];

export default function FrontingScreen() {
  const router = useRouter();
  const { state, addFronting, addIntroject, awardXp } = useApp();
  const [wing, setWing] = useState<Wing>(wingFor());
  const [cost, setCost] = useState(5);
  const [battery, setBattery] = useState(5);
  const [mask, setMask] = useState('');
  const [truth, setTruth] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [voice, setVoice] = useState('');
  const [conviction, setConviction] = useState(5);
  const [reply, setReply] = useState('');

  const toggleTag = (t: string) =>
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const saveFronting = () => {
    addFronting({ wing, cost, battery, mask: mask.trim(), truth: truth.trim(), tags });
    awardXp(15);
    setMask('');
    setTruth('');
    setTags([]);
    router.back();
  };

  const saveIntroject = () => {
    if (!voice.trim()) return;
    addIntroject({ wing, voice: voice.trim(), conviction, reply: reply.trim() });
    awardXp(10);
    setVoice('');
    setReply('');
  };

  const totals = useMemo(() => {
    const cost = state.fronting.length
      ? state.fronting.reduce((a, f) => a + f.cost, 0) / state.fronting.length
      : 0;
    const battery = state.fronting.length
      ? state.fronting.reduce((a, f) => a + f.battery, 0) / state.fronting.length
      : null;
    return { cost, battery };
  }, [state.fronting]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Fronting tracker</Text>
      <Text style={styles.body}>
        Fronting is the work of presenting a version of yourself that is easier for others to be around. Logging
        the cost of it is the first step to noticing you are doing it.
      </Text>

      <SectionTitle title="Which part of the day" subtitle="Movements are how the day is split into waves." />
      <View style={styles.chipWrap}>
        {WINGS.map((w) => (
          <Chip key={w.id} label={w.label} selected={wing === w.id} onPress={() => setWing(w.id)} />
        ))}
      </View>

      <Card style={styles.card}>
        <SectionTitle title="The mask" subtitle="What were you performing?" />
        <View style={styles.chipWrap}>
          {MASK_TAGS.map((t) => (
            <Chip key={t} label={t} selected={tags.includes(t)} onPress={() => toggleTag(t)} />
          ))}
        </View>
        <Field
          label="Describe it in your words"
          placeholder="e.g. performed being fine at work"
          value={mask}
          onChangeText={setMask}
          multiline
        />
      </Card>

      <Card style={styles.card}>
        <SectionTitle title="What it cost" subtitle="Energy spent keeping the mask on." />
        <ScaleRow value={cost} onChange={setCost} lowLabel="Barely anything" highLabel="Everything I had" />
        <View style={styles.spacer} />
        <SectionTitle title="Battery left" subtitle="How much you had afterwards." />
        <ScaleRow value={battery} onChange={setBattery} lowLabel="Empty" highLabel="Full" />
        <View style={styles.spacer} />
        <SectionTitle title="Underneath it" subtitle="What was actually true?" />
        <Field
          placeholder="What was actually true?"
          value={truth}
          onChangeText={setTruth}
          multiline
          style={{ height: 90, textAlignVertical: 'top' }}
        />
        <PrimaryButton label="Save fronting entry" tone="leaf" onPress={saveFronting} style={{ marginTop: spacing.md }} />
      </Card>

      <Card style={styles.card}>
        <SectionTitle title="Introject note" subtitle="A quick capture of the inner voice, mid-thought." />
        <Field
          label="The voice, as heard"
          placeholder="e.g. they are all going to leave"
          value={voice}
          onChangeText={setVoice}
          multiline
          style={{ height: 80, textAlignVertical: 'top' }}
        />
        <View style={styles.spacer} />
        <ScaleRow
          value={conviction}
          onChange={setConviction}
          lowLabel="Barely believable"
          highLabel="Totally true"
        />
        <View style={styles.spacer} />
        <SectionTitle title="Your reply" subtitle="What you want to answer back to that voice." />
        <Field
          placeholder="e.g. some might, and I would still be here"
          value={reply}
          onChangeText={setReply}
          multiline
          style={{ height: 70, textAlignVertical: 'top' }}
        />
        <PrimaryButton
          label="Save introject note"
          tone="honey"
          onPress={saveIntroject}
          disabled={!voice.trim()}
          style={{ marginTop: spacing.md }}
        />
      </Card>

      <SectionTitle title="History" subtitle="Everything you have logged so far." />
      {state.fronting.length === 0 && state.introjects.length === 0 ? (
        <EmptyState
          title="Nothing logged yet"
          body="Your first entry will show up here. Small notes are still notes."
        />
      ) : (
        <View style={styles.historyList}>
          {state.fronting.map((f) => (
            <Card key={f.id} style={styles.historyCard}>
              <View style={styles.historyHead}>
                <Text style={styles.historyTitle}>
                  {f.mask || 'Fronting'} · {WINGS.find((w) => w.id === f.wing)?.label}
                </Text>
                <Text style={styles.historyMeta}>
                  {new Date(f.createdAt).toLocaleDateString()} {new Date(f.createdAt).toLocaleTimeString()}
                </Text>
              </View>
              <Text style={styles.historyLine}>Cost {f.cost}/10 · battery left {f.battery}/10</Text>
              {f.tags.length ? <Text style={styles.historyLine}>{f.tags.join(' · ')}</Text> : null}
              {f.truth ? <Text style={styles.historyTruth}>{f.truth}</Text> : null}
            </Card>
          ))}
          {state.introjects.map((i) => (
            <Card key={i.id} style={[styles.historyCard, styles.introjectCard]}>
              <View style={styles.historyHead}>
                <Text style={styles.historyTitle}>Introject · {WINGS.find((w) => w.id === i.wing)?.label}</Text>
                <Text style={styles.historyMeta}>
                  {new Date(i.createdAt).toLocaleDateString()} {new Date(i.createdAt).toLocaleTimeString()}
                </Text>
              </View>
              <Text style={styles.historyTruth}>“{i.voice}”</Text>
              <Text style={styles.historyLine}>Conviction {i.conviction}/10</Text>
              {i.reply ? <Text style={styles.historyLine}>Reply: {i.reply}</Text> : null}
            </Card>
          ))}
        </View>
      )}

      <Card style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Running average</Text>
        <Text style={styles.summaryText}>
          {state.fronting.length
            ? `Average fronting cost ${totals.cost.toFixed(1)}/10. ${
                totals.battery !== null ? `Average battery left ${totals.battery.toFixed(1)}/10.` : ''
              }`
            : 'Log at least one fronting entry to see averages.'}
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md },
  title: { ...type.display },
  body: { ...type.body, lineHeight: 22 },
  card: { gap: spacing.sm },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  helper: { ...type.small, marginTop: 6 },
  spacer: { height: spacing.sm },
  quote: { ...type.body, fontStyle: 'italic', lineHeight: 22, color: colors.inkSoft },
  historyList: { gap: spacing.sm },
  historyCard: { gap: 3 },
  introjectCard: { backgroundColor: 'rgba(191,227,242,0.55)' },
  historyHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  historyTitle: { ...type.heading, flex: 1 },
  historyMeta: { ...type.small, fontSize: 11 },
  historyLine: { ...type.small },
  historyTruth: { ...type.body, marginTop: 2 },
  summaryCard: { backgroundColor: 'rgba(127,176,105,0.22)', borderRadius: radii.lg },
  summaryTitle: { ...type.heading },
  summaryText: { ...type.small, marginTop: 2, lineHeight: 19 },
});
