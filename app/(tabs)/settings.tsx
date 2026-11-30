import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { BearAvatar } from '@/components/Characters';
import { Card, Chip, Field, PrimaryButton, SectionTitle } from '@/components/Ui';
import { BEARS, CRISIS_LINES, FOCUS_AREAS } from '@/constants/content';
import { colors, radii, spacing, type } from '@/constants/theme';
import { useApp } from '@/store/AppStore';

const APP_CANDIDATES = ['Social media', 'Short video', 'News feed', 'Group chat', 'Shopping', 'Games'];

export default function SettingsScreen() {
  const router = useRouter();
  const { state, setProfile, setSymphony, toggleBlockedApp, reset } = useApp();
  const [symphonyInput, setSymphonyInput] = useState(state.symphonyId ?? '');
  const bear = BEARS.find((b) => b.id === state.profile.bearId) ?? BEARS[0];

  const toggleArea = (id: string) => {
    const current = state.profile.focusAreas;
    const next = current.includes(id) ? current.filter((a) => a !== id) : [...current, id];
    setProfile({ focusAreas: next });
  };

  const confirmReset = () => {
    Alert.alert('Clear everything?', 'All logs, journal entries and settings on this device will be removed.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear all data',
        style: 'destructive',
        onPress: () => {
          reset();
          router.replace('/onboarding');
        },
      },
    ]);
  };

  const saveSymphony = () => {
    const value = symphonyInput.trim();
    if (!value) {
      Alert.alert('Symphony id needed', 'Paste the id from your Oceans Symphony account to link them.');
      return;
    }
    setSymphony(value);
    Alert.alert('Linked', `Fronting entries will now carry the Symphony id ${value}.`);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Settings</Text>

      <Card style={styles.card}>
        <View style={styles.bearRow}>
          <BearAvatar bear={bear} size={72} />
          <View style={{ flex: 1 }}>
            <Text style={styles.bearName}>{bear.name}</Text>
            <Text style={styles.small}>{bear.title}</Text>
            <Text style={styles.small}>{state.profile.name || 'No name set'}</Text>
          </View>
        </View>
        <View style={styles.chipWrap}>
          {BEARS.map((b) => (
            <Chip
              key={b.id}
              label={b.name}
              selected={b.id === state.profile.bearId}
              onPress={() => setProfile({ bearId: b.id })}
            />
          ))}
        </View>
        <Field
          label="Your name"
          value={state.profile.name}
          onChangeText={(v) => setProfile({ name: v })}
          placeholder="Name"
        />
      </Card>

      <SectionTitle title="Focus areas" subtitle="These shape your journal prompts and diversions." />
      <Card style={styles.card}>
        <View style={styles.chipWrap}>
          {FOCUS_AREAS.map((a) => (
            <Chip key={a.id} label={a.name} selected={state.profile.focusAreas.includes(a.id)} onPress={() => toggleArea(a.id)} />
          ))}
        </View>
      </Card>

      <SectionTitle title="Oceans Symphony link" subtitle="Fronting and introject notes carry this id when you sync." />
      <Card style={styles.card}>
        <Field
          label="Symphony id"
          placeholder="e.g. OS-XXXX-XXXX"
          value={symphonyInput}
          onChangeText={setSymphonyInput}
          autoCapitalize="characters"
        />
        <PrimaryButton label="Save link" tone="leaf" onPress={saveSymphony} />
        {state.lastSymphonySync ? (
          <Text style={styles.small}>Last synced {new Date(state.lastSymphonySync).toLocaleString()}</Text>
        ) : (
          <Text style={styles.small}>Not linked yet. Everything still works offline.</Text>
        )}
        <PrimaryButton
          label="Open Symphony view"
          tone="ghost"
          onPress={() => router.push('/symphony')}
          style={{ marginTop: spacing.sm }}
        />
      </Card>

      <SectionTitle title="App locker" subtitle="Apps you want to reach less easily." />
      <Card style={styles.card}>
        <View style={styles.chipWrap}>
          {APP_CANDIDATES.map((a) => (
            <Chip
              key={a}
              label={a}
              selected={state.blockedApps.includes(a)}
              onPress={() => toggleBlockedApp(a)}
            />
          ))}
        </View>
        <Text style={styles.small}>
          Honey Pot cannot force-close other apps on every device. This list is a daily intention you can see
          at a glance.
        </Text>
      </Card>

      <SectionTitle title="If you need support" subtitle="Please reach a real person." />
      <Card style={[styles.card, styles.crisisCard]}>
        {CRISIS_LINES.map((c) => (
          <Text key={c.label} style={styles.small}>
            {c.label}: {c.value}
          </Text>
        ))}
      </Card>

      <SectionTitle title="Data" subtitle="Everything is stored on this device." />
      <Card style={styles.card}>
        <PrimaryButton label="Clear all data" tone="danger" onPress={confirmReset} />
      </Card>

      <Text style={styles.version}>Honey Pot v1.0.0 · educational use only</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md },
  title: { ...type.display },
  card: { gap: spacing.sm },
  bearRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  bearName: { ...type.heading },
  small: { ...type.small, lineHeight: 19 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  crisisCard: { backgroundColor: 'rgba(196,87,74,0.12)' },
  version: { ...type.small, textAlign: 'center', marginTop: spacing.md },
});
