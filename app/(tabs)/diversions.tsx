import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Card, Chip, EmptyState, PrimaryButton, SectionTitle } from '@/components/Ui';
import { DIVERSIONS } from '@/constants/content';
import { colors, radii, spacing, type } from '@/constants/theme';
import { useApp } from '@/store/AppStore';

export default function DiversionsScreen() {
  const { state, completeDiversion, awardXp } = useApp();
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set(DIVERSIONS.map((d) => d.category));
    return ['All', ...Array.from(set)];
  }, []);

  const list = category === 'All' ? DIVERSIONS : DIVERSIONS.filter((d) => d.category === category);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Dopamine diversions</Text>
      <Text style={styles.body}>
        Healthy alternatives to the things that numbs out. Pick one, do it, and the pot fills a little.
      </Text>

      <View style={styles.chipWrap}>
        {categories.map((c) => (
          <Chip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
        ))}
      </View>

      <View style={styles.list}>
        {list.map((d) => {
          const done = state.completedDiversions.includes(d.id);
          const times = state.diversions.filter((x) => x.diversionId === d.id).length;
          return (
            <Card key={d.id} style={styles.card}>
              <View style={styles.head}>
                <Text style={styles.cardTitle}>{d.title}</Text>
                <Text style={styles.meta}>
                  {d.minutes} min{done ? ' · done' : ''}
                  {times > 1 ? ` · ${times}x` : ''}
                </Text>
              </View>
              <Text style={styles.category}>{d.category}</Text>
              {d.steps.map((s) => (
                <Text key={s} style={styles.step}>
                  {s}
                </Text>
              ))}
              <PrimaryButton
                label={done ? 'Log another' : 'Mark as done'}
                tone={done ? 'ghost' : 'leaf'}
                onPress={() => {
                  completeDiversion(d.id, d.minutes);
                  awardXp(10);
                }}
                style={{ marginTop: spacing.sm }}
              />
            </Card>
          );
        })}
      </View>

      {list.length === 0 ? (
        <EmptyState title="Nothing here yet" body="Try another category." />
      ) : null}

      <Card style={styles.statsCard}>
        <Text style={styles.statsTitle}>Your diversions</Text>
        <Text style={styles.statsText}>
          {state.diversions.length} logged · {state.diversions.reduce((a, d) => a + d.minutes, 0)} minutes total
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
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  list: { gap: spacing.sm },
  card: { gap: 2 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { ...type.heading, flex: 1 },
  meta: { ...type.small, color: colors.leafDeep },
  category: { ...type.small, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.6 },
  step: { ...type.small, lineHeight: 20 },
  statsCard: { backgroundColor: 'rgba(127,176,105,0.22)', borderRadius: radii.lg },
  statsTitle: { ...type.heading },
  statsText: { ...type.small, marginTop: 2 },
});
