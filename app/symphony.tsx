import React, { useMemo } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Share2 } from 'lucide-react-native';

import { Card, Chip, EmptyState, PrimaryButton, SectionTitle } from '@/components/Ui';
import { colors, radii, spacing, type } from '@/constants/theme';
import { buildPayload, payloadToText, WINGS } from '@/lib/symphony';
import { useApp } from '@/store/AppStore';

export default function SymphonyScreen() {
  const router = useRouter();
  const { state } = useApp();
  const payload = useMemo(() => buildPayload(state), [state]);

  const share = async () => {
    try {
      await Share.share({
        title: 'Honey Pot Symphony',
        message: payloadToText(payload),
      });
    } catch {
      // user cancelled the share sheet
    }
  };

  const shareJson = async () => {
    try {
      await Share.share({
        title: 'Honey Pot Symphony data',
        message: JSON.stringify(payload, null, 2),
      });
    } catch {
      // user cancelled the share sheet
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back} accessibilityRole="button">
          <ArrowLeft size={20} color={colors.ink} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Symphony</Text>
          <Text style={styles.subtitle}>
            {state.symphonyId ? `Linked to ${state.symphonyId}` : 'Not linked to Oceans Symphony yet'}
          </Text>
        </View>
      </View>

      <Card style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Summary label="Fronting events" value={String(payload.summary.totalFronting)} />
          <Summary label="Avg cost" value={`${payload.summary.averageCost.toFixed(1)}/10`} />
          <Summary
            label="Avg battery"
            value={payload.summary.averageBattery !== null ? `${payload.summary.averageBattery.toFixed(1)}/10` : 'n/a'}
          />
          <Summary label="Introjects" value={String(payload.summary.introjectCount)} />
        </View>
        <Text style={styles.small}>
          Journal entries {payload.summary.journalCount} · Diversion minutes {payload.summary.diversionMinutes}
          {payload.summary.moodAverage !== null
            ? ` · Avg mood ${payload.summary.moodAverage.toFixed(1)}/10`
            : ''}
        </Text>
      </Card>

      <SectionTitle title="Movements" subtitle="The day split into four waves." />
      {payload.arcs.every((a) => a.notes.length === 0) ? (
        <EmptyState
          title="No movement logged yet"
          body="Log a fronting entry or an introject note and the day starts to take shape."
        />
      ) : (
        <View style={styles.arcs}>
          {payload.arcs.map((arc) => (
            <Card key={arc.wing} style={styles.arcCard}>
              <View style={styles.arcHead}>
                <Text style={styles.arcTitle}>{arc.label}</Text>
                <Text style={styles.arcMeta}>
                  {arc.pressure ? `pressure ${arc.pressure.toFixed(1)}/10` : 'quiet'}
                </Text>
              </View>
              {arc.notes.length === 0 ? (
                <Text style={styles.small}>Nothing logged in this movement.</Text>
              ) : (
                arc.notes.map((n) => (
                  <View key={`${n.kind}-${n.id}`} style={styles.noteRow}>
                    <Chip label={n.kind} />
                    <Text style={styles.noteText} numberOfLines={3}>
                      {n.summary}
                    </Text>
                  </View>
                ))
              )}
              {arc.battery !== null ? (
                <Text style={styles.small}>Battery left after this movement: {arc.battery.toFixed(1)}/10</Text>
              ) : null}
            </Card>
          ))}
        </View>
      )}

      <SectionTitle title="Sync to Oceans Symphony" subtitle="Share a snapshot of the day." />
      <Card style={styles.card}>
        <PrimaryButton label="Share readable summary" tone="leaf" onPress={share} />
        <PrimaryButton label="Share JSON data" tone="ghost" onPress={shareJson} />
        <View style={styles.noteRow}>
          <Share2 size={16} color={colors.inkSoft} />
          <Text style={styles.small}>
            Sharing gives you the day's movements as text or JSON. Nothing is uploaded automatically.
          </Text>
        </View>
      </Card>
    </ScrollView>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summary}>
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.small}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  back: { padding: spacing.xs },
  title: { ...type.title },
  subtitle: { ...type.small },
  summaryCard: { gap: spacing.sm },
  summaryRow: { flexDirection: 'row', gap: spacing.sm },
  summary: { flex: 1, alignItems: 'center' },
  summaryValue: { fontSize: 19, fontWeight: '800', color: colors.ink },
  small: { ...type.small, lineHeight: 18 },
  arcs: { gap: spacing.sm },
  arcCard: { gap: 4 },
  arcHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  arcTitle: { ...type.heading },
  arcMeta: { ...type.small, color: colors.leafDeep },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: 6 },
  noteText: { ...type.small, flex: 1 },
  card: { gap: spacing.sm },
});
