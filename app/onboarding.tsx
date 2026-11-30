import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { BearAvatar } from '@/components/Characters';
import { Card, Chip, Field, PrimaryButton } from '@/components/Ui';
import { BEARS, FOCUS_AREAS } from '@/constants/content';
import { colors, radii, spacing, type } from '@/constants/theme';
import { useApp } from '@/store/AppStore';

const STEPS = ['Welcome', 'Your bear', 'Focus areas'];

export default function Onboarding() {
  const router = useRouter();
  const { setProfile } = useApp();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [bearId, setBearId] = useState(BEARS[0].id);
  const [areas, setAreas] = useState<string[]>([]);

  const toggleArea = (id: string) => {
    setAreas((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  };

  const finish = () => {
    setProfile({ name: name.trim(), bearId, focusAreas: areas, onboarded: true });
    router.replace('/(tabs)');
  };

  const bear = BEARS.find((b) => b.id === bearId) ?? BEARS[0];

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.progressRow}>
          {STEPS.map((s, i) => (
            <View key={s} style={[styles.progressPip, i <= step && styles.progressPipActive]} />
          ))}
        </View>
        <Text style={styles.stepLabel}>{STEPS[step]}</Text>

        {step === 0 && (
          <View style={styles.step}>
            <BearAvatar bear={bear} size={190} mood="happy" />
            <Text style={styles.title}>Welcome to Honey Pot</Text>
            <Text style={styles.body}>
              A small, private place to keep track of what you are actually carrying. Everything stays on this
              device unless you choose to export it.
            </Text>
            <View style={styles.noteBox}>
              <Text style={styles.noteText}>
                Honey Pot is educational and reflective. It is not therapy and is not a replacement for
                professional care.
              </Text>
            </View>
          </View>
        )}

        {step === 1 && (
          <View style={styles.step}>
            <Text style={styles.title}>Who is with you?</Text>
            <Text style={styles.body}>Pick the bear that matches how you want to be supported.</Text>
            <View style={styles.bearRow}>
              {BEARS.map((b) => (
                <Pressable
                  key={b.id}
                  onPress={() => setBearId(b.id)}
                  style={[styles.bearCard, b.id === bearId && styles.bearCardActive]}
                >
                  <BearAvatar bear={b} size={92} mood={b.id === bearId ? 'happy' : 'idle'} />
                  <Text style={styles.bearName}>{b.name}</Text>
                  <Text style={styles.bearTitle}>{b.title}</Text>
                  <Text style={styles.bearBlurb}>{b.blurb}</Text>
                </Pressable>
              ))}
            </View>
            <Field
              label="What should we call you?"
              placeholder="Your name, or a nickname"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>
        )}

        {step === 2 && (
          <View style={styles.step}>
            <Text style={styles.title}>What do you want support with?</Text>
            <Text style={styles.body}>Choose any that fit. You can change these later in Settings.</Text>
            <Card>
              <View style={styles.chipWrap}>
                {FOCUS_AREAS.map((a) => (
                  <Chip key={a.id} label={a.name} selected={areas.includes(a.id)} onPress={() => toggleArea(a.id)} />
                ))}
              </View>
              {areas.length ? (
                <Text style={styles.selectionNote}>
                  {areas.length} selected: {areas.map((id) => FOCUS_AREAS.find((a) => a.id === id)?.name).join(', ')}
                </Text>
              ) : (
                <Text style={styles.selectionNote}>None selected. That is fine too.</Text>
              )}
            </Card>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {step > 0 ? (
          <Pressable onPress={() => setStep((s) => s - 1)} style={styles.backButton}>
            <Text style={styles.backText}>Back</Text>
          </Pressable>
        ) : (
          <View style={styles.backButton} />
        )}
        <PrimaryButton
          label={step === STEPS.length - 1 ? 'Start my pot' : 'Continue'}
          onPress={() => (step === STEPS.length - 1 ? finish() : setStep((s) => s + 1))}
          style={styles.nextButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md },
  progressRow: { flexDirection: 'row', gap: 6 },
  progressPip: { flex: 1, height: 6, borderRadius: radii.pill, backgroundColor: 'rgba(107,74,47,0.15)' },
  progressPipActive: { backgroundColor: colors.honey },
  stepLabel: { ...type.small, textTransform: 'uppercase', letterSpacing: 1 },
  step: { gap: spacing.sm },
  title: { ...type.display },
  body: { ...type.body, lineHeight: 22 },
  noteBox: {
    backgroundColor: 'rgba(255,255,255,0.75)',
    borderRadius: radii.md,
    padding: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.leaf,
  },
  noteText: { ...type.small, lineHeight: 19 },
  bearRow: { gap: spacing.sm, marginBottom: spacing.sm },
  bearCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  bearCardActive: { borderColor: colors.honey },
  bearName: { ...type.heading, marginTop: 4 },
  bearTitle: { ...type.small, color: colors.leafDeep },
  bearBlurb: { ...type.small, textAlign: 'center', marginTop: 4 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  selectionNote: { ...type.small, marginTop: spacing.sm },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    paddingTop: spacing.sm,
    backgroundColor: 'rgba(255,253,245,0.92)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(107,74,47,0.12)',
  },
  backButton: { minWidth: 64 },
  backText: { ...type.body, color: colors.inkSoft },
  nextButton: { flex: 1 },
});
