import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Sparkles } from 'lucide-react-native';

import { BearAvatar, HoneyPot } from '@/components/Characters';
import { Card, PrimaryButton, SectionTitle, StatTile } from '@/components/Ui';
import { AFFIRMATIONS, BEARS, DIVERSIONS } from '@/constants/content';
import { colors, radii, spacing, type } from '@/constants/theme';
import { useApp } from '@/store/AppStore';

export default function PotScreen() {
  const router = useRouter();
  const { state, awardXp, completeDiversion } = useApp();
  const bear = BEARS.find((b) => b.id === state.profile.bearId) ?? BEARS[0];

  const dayIndex = useMemo(() => {
    const now = new Date();
    return now.getDate() + now.getMonth() * 31 + now.getFullYear();
  }, []);
  const affirmation = AFFIRMATIONS[dayIndex % AFFIRMATIONS.length];

  const todaysDiversions = useMemo(() => {
    const seed = dayIndex % DIVERSIONS.length;
    return [DIVERSIONS[seed], DIVERSIONS[(seed + 5) % DIVERSIONS.length]];
  }, [dayIndex]);

  const potProgress = (state.xp % 100) / 100;
  const isToday = (ts: number) => new Date(ts).toDateString() === new Date().toDateString();
  const todayFronting = state.fronting.filter((f) => isToday(f.createdAt));
  const todayIntrojects = state.introjects.filter((i) => isToday(i.createdAt));

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.greeting}>{state.profile.name ? `Hello, ${state.profile.name}` : 'Hello'}</Text>
          <Text style={styles.subGreeting}>How is the pot today?</Text>
        </View>
        <Pressable onPress={() => router.push('/quick-front')} style={styles.quickButton} accessibilityRole="button">
          <Plus size={18} color={colors.ink} />
          <Text style={styles.quickText}>Log</Text>
        </Pressable>
      </View>

      <Card style={styles.heroCard}>
        <View style={styles.heroRow}>
          <BearAvatar bear={bear} size={112} mood={todayFronting.length ? 'tired' : 'happy'} />
          <View style={styles.heroRight}>
            <HoneyPot progress={potProgress} size={104} />
            <Text style={styles.xpText}>{state.xp % 100} / 100 honey</Text>
            <Text style={styles.streakText}>{state.streak} day streak</Text>
          </View>
        </View>
        <View style={styles.statRow}>
          <StatTile label="Fronting" value={String(todayFronting.length)} />
          <StatTile label="Introjects" value={String(todayIntrojects.length)} />
          <StatTile label="Entries" value={String(state.journal.length)} />
          <StatTile label="Diversions" value={String(state.diversions.length)} />
        </View>
      </Card>

      <Card style={styles.affirmationCard}>
        <Sparkles size={18} color={colors.honeyDeep} />
        <Text style={styles.affirmation}>{affirmation}</Text>
      </Card>

      <SectionTitle title="Today's diversions" subtitle="Two things that could refill you instead of numbing out." />
      <View style={styles.diversionList}>
        {todaysDiversions.map((d) => {
          const done = state.completedDiversions.includes(d.id);
          return (
            <Card key={d.id} style={styles.diversionCard}>
              <View style={styles.diversionHead}>
                <Text style={styles.diversionTitle}>{d.title}</Text>
                <Text style={styles.diversionMeta}>{d.minutes} min</Text>
              </View>
              {d.steps.map((s) => (
                <Text key={s} style={styles.stepLine}>
                  {s}
                </Text>
              ))}
              <PrimaryButton
                label={done ? 'Done today' : 'Mark as done'}
                tone={done ? 'ghost' : 'leaf'}
                onPress={() => {
                  if (!done) {
                    completeDiversion(d.id, d.minutes);
                    awardXp(10);
                  }
                }}
                style={{ marginTop: spacing.sm }}
              />
            </Card>
          );
        })}
      </View>

      <SectionTitle title="Jump in" subtitle="Everything here works offline." />
      <View style={styles.actionGrid}>
        <ActionTile label="Fronting tracker" body="What did the mask cost?" onPress={() => router.push('/(tabs)/fronting')} />
        <ActionTile
          label="Introject note"
          body="Catch the inner voice"
          onPress={() => router.push('/quick-front?tab=introject')}
        />
        <ActionTile label="Journal" body="Prompts tuned to you" onPress={() => router.push('/(tabs)/journal')} />
        <ActionTile label="Symphony" body="See today's movements" onPress={() => router.push('/symphony')} />
      </View>

      <View style={styles.footerNote}>
        <Text style={styles.footerText}>
          Honey Pot is educational and reflective, not a substitute for professional care.
        </Text>
      </View>
    </ScrollView>
  );
}

function ActionTile({ label, body, onPress }: { label: string; body: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.actionTile, pressed && { opacity: 0.8 }]}>
      <Text style={styles.actionLabel}>{label}</Text>
      <Text style={styles.actionBody}>{body}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerText: { flex: 1 },
  greeting: { ...type.display },
  subGreeting: { ...type.small },
  quickButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.honey,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radii.pill,
  },
  quickText: { fontWeight: '800', color: colors.ink },
  heroCard: { gap: spacing.md },
  heroRow: { flexDirection: 'row', alignItems: 'center' },
  heroRight: { flex: 1, alignItems: 'center' },
  xpText: { ...type.small, marginTop: 2 },
  streakText: { ...type.small, color: colors.leafDeep },
  statRow: { flexDirection: 'row', gap: spacing.sm },
  affirmationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: 'rgba(191,227,242,0.55)',
  },
  affirmation: { ...type.body, flex: 1, fontStyle: 'italic', lineHeight: 21 },
  diversionList: { gap: spacing.sm },
  diversionCard: { gap: 2 },
  diversionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  diversionTitle: { ...type.heading, flex: 1 },
  diversionMeta: { ...type.small, color: colors.leafDeep },
  stepLine: { ...type.small, lineHeight: 20 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  actionTile: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  actionLabel: { ...type.heading },
  actionBody: { ...type.small, marginTop: 2 },
  footerNote: { marginTop: spacing.md },
  footerText: { ...type.small, textAlign: 'center', lineHeight: 18 },
});
