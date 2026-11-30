import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { Card, Chip, EmptyState, Field, PrimaryButton, ScaleRow, SectionTitle } from '@/components/Ui';
import { CRISIS_LINES, DAILY_REFLECTION, JOURNAL_PROMPTS } from '@/constants/content';
import { colors, spacing, type } from '@/constants/theme';
import { useApp, wingFor } from '@/store/AppStore';

const CRISIS_PHRASES = ['suicide', 'kill myself', 'want to die', 'end it all', 'hurt myself'];

export default function JournalScreen() {
  const router = useRouter();
  const { state, addJournal, addMood, awardXp } = useApp();
  const [promptIndex, setPromptIndex] = useState(0);
  const [body, setBody] = useState('');
  const [mood, setMood] = useState(6);

  const focus = state.profile.focusAreas[0] ?? 'default';
  const prompts = JOURNAL_PROMPTS[focus] ?? JOURNAL_PROMPTS.default;
  const pool = useMemo(() => [...(prompts.length ? prompts : []), ...DAILY_REFLECTION], [prompts]);
  const prompt = pool.length ? pool[promptIndex % pool.length] : DAILY_REFLECTION[0];

  const checkCrisis = (entry: string) => {
    const lower = entry.toLowerCase();
    return CRISIS_PHRASES.some((p) => lower.includes(p));
  };

  const save = () => {
    if (!body.trim()) return;
    if (checkCrisis(body)) {
      Alert.alert('You deserve support', 'Honey Pot is not a crisis service. Please reach out to a real person.', [
        { text: 'I understand' },
        { text: 'Show helplines', onPress: () => router.push('/settings') },
      ]);
    }
    addJournal({ prompt, body: body.trim(), mood, wing: wingFor() });
    addMood({ mood, wing: wingFor() });
    awardXp(50);
    setBody('');
    setPromptIndex((i) => i + 1);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Journal</Text>
      <Text style={styles.body}>Prompts shift with the focus areas you picked, and rotate so they stay fresh.</Text>

      <Card style={styles.promptCard}>
        <Text style={styles.promptLabel}>Today's prompt</Text>
        <Text style={styles.promptText}>{prompt}</Text>
        <View style={styles.promptActions}>
          <Chip label="Another prompt" onPress={() => setPromptIndex((i) => i + 1)} />
          <Chip label="Reflection" onPress={() => setPromptIndex((i) => i + prompts.length)} />
        </View>
      </Card>

      <Card style={styles.card}>
        <Field
          placeholder="Write whatever comes out..."
          value={body}
          onChangeText={setBody}
          multiline
          style={{ height: 170, textAlignVertical: 'top' }}
        />
        <Text style={styles.label}>How are you right now?</Text>
        <ScaleRow value={mood} onChange={setMood} lowLabel="Very low" highLabel="Good" />
        <PrimaryButton label="Save entry" tone="leaf" onPress={save} disabled={!body.trim()} style={{ marginTop: spacing.md }} />
      </Card>

      <SectionTitle title="Past entries" subtitle="Saved on this device only." />
      {state.journal.length === 0 ? (
        <EmptyState title="No entries yet" body="Your first entry can be two words. That is enough to start." />
      ) : (
        <View style={styles.list}>
          {state.journal.map((e) => (
            <Card key={e.id} style={styles.entry}>
              <Text style={styles.entryPrompt}>{e.prompt}</Text>
              <Text style={styles.entryBody}>{e.body}</Text>
              <Text style={styles.entryMeta}>
                {new Date(e.createdAt).toLocaleDateString()} · mood {e.mood}/10
              </Text>
            </Card>
          ))}
        </View>
      )}

      <Card style={styles.helpCard}>
        <Text style={styles.helpTitle}>If you need help now</Text>
        {CRISIS_LINES.map((c) => (
          <Text key={c.label} style={styles.helpLine}>
            {c.label}: {c.value}
          </Text>
        ))}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md },
  title: { ...type.display },
  body: { ...type.body, lineHeight: 22 },
  promptCard: { backgroundColor: 'rgba(253,231,174,0.7)' },
  promptLabel: { ...type.small, textTransform: 'uppercase', letterSpacing: 1 },
  promptText: { ...type.heading, fontSize: 19, lineHeight: 26, marginTop: 6 },
  promptActions: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.sm },
  card: { gap: spacing.xs },
  label: { ...type.small, marginTop: spacing.sm, marginBottom: 6 },
  list: { gap: spacing.sm },
  entry: { gap: 4 },
  entryPrompt: { ...type.small, fontStyle: 'italic' },
  entryBody: { ...type.body, lineHeight: 21 },
  entryMeta: { ...type.small, fontSize: 11, marginTop: 4 },
  helpCard: { backgroundColor: 'rgba(196,87,74,0.12)' },
  helpTitle: { ...type.heading },
  helpLine: { ...type.small, lineHeight: 19 },
});
