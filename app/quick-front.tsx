import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { BearAvatar } from '@/components/Characters';
import { Card, Chip, Field, PrimaryButton, ScaleRow, SectionTitle } from '@/components/Ui';
import { BEARS } from '@/constants/content';
import { colors, radii, spacing, type } from '@/constants/theme';
import { Wing } from '@/constants/types';
import { WINGS } from '@/lib/symphony';
import { useApp, wingFor } from '@/store/AppStore';

export default function QuickFront() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tab?: string }>();
  const { state, addFronting, addIntroject, awardXp } = useApp();
  const bear = BEARS.find((b) => b.id === state.profile.bearId) ?? BEARS[0];

  const [tab, setTab] = useState<'fronting' | 'introject'>(params.tab === 'introject' ? 'introject' : 'fronting');
  const [wing, setWing] = useState<Wing>(wingFor());
  const [cost, setCost] = useState(5);
  const [battery, setBattery] = useState(5);
  const [mask, setMask] = useState('');
  const [truth, setTruth] = useState('');
  const [voice, setVoice] = useState('');
  const [conviction, setConviction] = useState(5);
  const [reply, setReply] = useState('');

  const save = () => {
    if (tab === 'fronting') {
      addFronting({ wing, cost, battery, mask: mask.trim(), truth: truth.trim(), tags: [] });
      awardXp(15);
    } else {
      if (!voice.trim()) return;
      addIntroject({ wing, voice: voice.trim(), conviction, reply: reply.trim() });
      awardXp(10);
    }
    router.back();
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <BearAvatar bear={bear} size={64} mood="thinking" />
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Quick log</Text>
          <Text style={styles.subtitle}>One tap, a few words, keep moving.</Text>
        </View>
        <Pressable onPress={() => router.back()} style={styles.close}>
          <Text style={styles.closeText}>Close</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.tabs}>
          <Chip label="Fronting" selected={tab === 'fronting'} onPress={() => setTab('fronting')} />
          <Chip label="Introject note" selected={tab === 'introject'} onPress={() => setTab('introject')} />
        </View>

        <SectionTitle title="Movement" subtitle="Which wave of the day is this?" />
        <View style={styles.chipWrap}>
          {WINGS.map((w) => (
            <Chip key={w.id} label={w.label} selected={wing === w.id} onPress={() => setWing(w.id)} />
          ))}
        </View>

        <Card style={styles.card}>
          {tab === 'fronting' ? (
            <>
              <Field
                label="What were you performing?"
                placeholder="e.g. being fine at work"
                value={mask}
                onChangeText={setMask}
              />
              <Text style={styles.label}>Energy it cost</Text>
              <ScaleRow value={cost} onChange={setCost} lowLabel="Almost none" highLabel="Everything" />
              <View style={{ height: spacing.md }} />
              <Text style={styles.label}>Battery left after</Text>
              <ScaleRow value={battery} onChange={setBattery} lowLabel="Empty" highLabel="Full" />
              <View style={{ height: spacing.md }} />
              <Field
                label="Underneath it"
                placeholder="What was actually true?"
                value={truth}
                onChangeText={setTruth}
                multiline
                style={{ height: 80, textAlignVertical: 'top' }}
              />
            </>
          ) : (
            <>
              <Field
                label="The voice, as heard"
                placeholder="e.g. they are all going to leave"
                value={voice}
                onChangeText={setVoice}
                multiline
                style={{ height: 80, textAlignVertical: 'top' }}
              />
              <Text style={styles.label}>How true it feels</Text>
              <ScaleRow
                value={conviction}
                onChange={setConviction}
                lowLabel="Barely"
                highLabel="Completely"
              />
              <View style={{ height: spacing.md }} />
              <Field
                label="Your reply"
                placeholder="What you want to answer back"
                value={reply}
                onChangeText={setReply}
                multiline
                style={{ height: 70, textAlignVertical: 'top' }}
              />
            </>
          )}
        </Card>

        <PrimaryButton
          label={tab === 'fronting' ? 'Save fronting' : 'Save introject'}
          onPress={save}
          disabled={tab === 'introject' && !voice.trim()}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  title: { ...type.title },
  subtitle: { ...type.small },
  close: { padding: spacing.sm },
  closeText: { ...type.small, color: colors.ink },
  content: { padding: spacing.lg, paddingTop: 0, gap: spacing.md, paddingBottom: spacing.xl },
  tabs: { flexDirection: 'row', gap: spacing.sm },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  card: { gap: spacing.xs },
  label: { ...type.small, marginTop: spacing.sm, marginBottom: 6 },
});
