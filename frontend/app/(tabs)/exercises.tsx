import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Screen, T, Card, Icon } from '@/src/components/ui';

// Defining the exercises right here so they never show up as "undefined"
const EXERCISES: Record<string, { id: string, title: string, desc: string, icon: string }[]> = {
  'Quick Boost': [
    { id: 'qb1', title: 'Take 3 Deep Breaths', desc: 'Inhale for 4 seconds, hold for 4, exhale for 6.', icon: 'wind' },
    { id: 'qb2', title: 'Hydrate', desc: 'Take a few sips of water right now.', icon: 'droplet' }
  ],
  'Grounding & Sensory': [
    { id: 'g1', title: '5-4-3-2-1 Method', desc: 'Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.', icon: 'eye' },
    { id: 'g2', title: 'Stretch & Shake', desc: 'Shake your hands out and roll your shoulders to release tension.', icon: 'activity' }
  ],
  'System & Co-Consciousness': [
    { id: 'sys1', title: 'Internal Check-In', desc: 'Ask internally: Who is close right now? Does anyone need anything?', icon: 'users' }
  ]
};

export default function SelfCare() {
  return (
    <Screen id="exercises" title="Tasks & Grounding" subtitle="Small, gentle steps.">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {Object.keys(EXERCISES).map((category) => (
          <View key={category} style={styles.categoryBlock}>
            <T kind="heading" style={styles.categoryTitle}>{category}</T>
            
            {EXERCISES[category].map((ex) => (
              <Card key={ex.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Icon name={ex.icon as any} size={18} color="#D97757" />
                  <T kind="body" style={styles.cardTitle}>{ex.title}</T>
                </View>
                <T kind="caption" style={styles.cardDesc}>{ex.desc}</T>
              </Card>
            ))}
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 40 },
  categoryBlock: { marginBottom: 24 },
  categoryTitle: { color: '#A6B09D', marginBottom: 12, fontSize: 16 },
  card: { marginBottom: 10, backgroundColor: '#2B3A2C', borderColor: '#435744' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  cardTitle: { color: '#EDE3D2', fontSize: 15, fontWeight: '600' },
  cardDesc: { color: '#A6B09D', fontSize: 13, paddingLeft: 26 }
});
