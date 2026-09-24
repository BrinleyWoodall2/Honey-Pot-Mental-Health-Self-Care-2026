import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { T } from '@/src/components/ui';

export default function SettingsScreen() {
  const router = useRouter();
  const [sound, setSound] = useState(true);
  const [nightMode, setNightMode] = useState(false);
  const [gentleMode, setGentleMode] = useState(false);

  useEffect(() => {
    (async () => {
      const sSound = await AsyncStorage.getItem('honey_sound');
      if (sSound !== null) setSound(JSON.parse(sSound));

      const sNight = await AsyncStorage.getItem('honey_night_mode');
      if (sNight !== null) setNightMode(JSON.parse(sNight));

      const sGentle = await AsyncStorage.getItem('honey_gentle_mode');
      if (sGentle !== null) setGentleMode(JSON.parse(sGentle));
    })();
  }, []);

  const setConfig = async (key: string, val: boolean, setter: (b: boolean) => void) => {
    setter(val);
    await AsyncStorage.setItem(key, JSON.stringify(val));
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <T kind="heading" style={styles.title}>Forest Settings</T>

        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.navButton} 
            onPress={() => router.push('/focus-setup')}
          >
            <T style={styles.navText}>🧭 Therapy Modalities & Focus Areas</T>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.navButton} 
            onPress={() => router.push('/pill-reminders')}
          >
            <T style={styles.navText}>💊 Pill & Supplement Reminders</T>
          </TouchableOpacity>

          <View style={styles.divider} />

          <View style={styles.row}>
            <T style={styles.label}>Sound Effects</T>
            <Switch
              value={sound}
              onValueChange={(v) => setConfig('honey_sound', v, setSound)}
              trackColor={{ false: '#9BB295', true: '#E5A93C' }}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <T style={styles.label}>Night Mode Canopy</T>
            <Switch
              value={nightMode}
              onValueChange={(v) => setConfig('honey_night_mode', v, setNightMode)}
              trackColor={{ false: '#9BB295', true: '#E5A93C' }}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <T style={styles.label}>Gentle Mode</T>
              <T kind="caption" style={{ color: '#5C6E55' }}>Hides numbers, ratings, and pressure</T>
            </View>
            <Switch
              value={gentleMode}
              onValueChange={(v) => setConfig('honey_gentle_mode', v, setGentleMode)}
              trackColor={{ false: '#9BB295', true: '#E5A93C' }}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3B4D3C' },
  scroll: { padding: 20, paddingTop: 50, gap: 16, alignItems: 'center' },
  title: { fontSize: 22, color: '#EDE3D2', fontWeight: 'bold' },
  card: {
    width: '100%',
    backgroundColor: '#D6E2D1',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#9BB295',
    padding: 16,
    gap: 8,
  },
  navButton: {
    backgroundColor: '#E5A93C',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    marginVertical: 4,
  },
  navText: { color: '#243325', fontWeight: 'bold', fontSize: 14 },
  divider: { height: 1, backgroundColor: '#B8CDB3', marginVertical: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { color: '#2C3A2A', fontWeight: 'bold', fontSize: 15 },
});
