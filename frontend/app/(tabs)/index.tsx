import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Image, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { T } from '@/src/components/ui';

export default function ClearingScreen() {
  const router = useRouter();
  const [isNight, setIsNight] = useState(false);
  const [bearIndex, setBearIndex] = useState(0);
  const bears: Array<'Sun' | 'Zen' | 'Sage'> = ['Sun', 'Zen', 'Sage'];

  useEffect(() => {
    (async () => {
      const savedNight = await AsyncStorage.getItem('honey_night_mode');
      if (savedNight !== null) setIsNight(JSON.parse(savedNight));
    })();
  }, []);

  const currentBear = bears[bearIndex];

  const cycleBear = () => {
    setBearIndex((prev) => (prev + 1) % bears.length);
  };

  const getBearGreeting = () => {
    if (currentBear === 'Sun') return 'Sun is soaking in the warm clearing breeze.';
    if (currentBear === 'Zen') return 'Zen sits quietly near the moss-covered stone.';
    return 'Sage rests beneath the pine canopy.';
  };

  const getBearArtwork = () => {
    switch (currentBear) {
      case 'Sun':
        return isNight 
          ? require('../../assets/images/sun-night.png') 
          : require('../../assets/images/sun-day.png');
      case 'Zen':
        return isNight 
          ? require('../../assets/images/zen-night.png') 
          : require('../../assets/images/zen-day.png');
      case 'Sage':
        return isNight 
          ? require('../../assets/images/sage-night.png') 
          : require('../../assets/images/sage-day.png');
      default:
        return require('../../assets/images/sun-day.png');
    }
  };

  return (
    <ImageBackground 
      source={isNight ? require('../../assets/images/edited-image.jpg') : require('../../assets/images/forest.jpg')} 
      style={styles.container}
      resizeMode="cover"
    >
      <View style={[styles.overlay, { backgroundColor: isNight ? 'rgba(15, 23, 30, 0.45)' : 'rgba(36, 51, 37, 0.25)' }]}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Header Controls */}
          <View style={styles.topRow}>
            <TouchableOpacity style={styles.pillTag} onPress={cycleBear}>
              <T kind="caption" style={styles.tagText}>Companion: {currentBear}</T>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.pillTag} 
              onPress={() => setIsNight(!isNight)}
            >
              <T kind="caption" style={styles.tagText}>{isNight ? 'Night' : 'Day'}</T>
            </TouchableOpacity>
          </View>

          {/* Bear Mascot Card */}
          <View style={styles.mascotCard}>
            <Image 
              source={getBearArtwork()} 
              style={styles.bearArtwork} 
              resizeMode="contain"
            />
            <T kind="heading" style={styles.mascotName}>{currentBear}</T>
            <T kind="caption" style={styles.mascotStatus}>{getBearGreeting()}</T>
          </View>

          {/* Daily Sanctuary Card */}
          <View style={styles.packCard}>
            <T kind="heading" style={styles.packTitle}>Today's Sanctuary</T>
            <T kind="caption" style={styles.packBody}>
              Gentle diversions and reflective journaling ready. No scores, no streaks, just your quiet space.
            </T>
          </View>

          {/* Clean Navigation Grid */}
          <View style={styles.menuGrid}>
            <View style={styles.row}>
              <TouchableOpacity style={styles.woodBtn} onPress={() => router.push('/(tabs)/calm')}>
                <T style={styles.btnText}>Diversions</T>
              </TouchableOpacity>
              <TouchableOpacity style={styles.woodBtn} onPress={() => router.push('/journal-entry')}>
                <T style={styles.btnText}>Leaf Journal</T>
              </TouchableOpacity>
            </View>

            <View style={styles.row}>
              <TouchableOpacity style={styles.woodBtn} onPress={() => router.push('/(tabs)/shop')}>
                <T style={styles.btnText}>Bear Post</T>
              </TouchableOpacity>
              <TouchableOpacity style={styles.woodBtn} onPress={() => router.push('/(tabs)/settings')}>
                <T style={styles.btnText}>Settings</T>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: { flex: 1 },
  scroll: { padding: 20, paddingTop: 56, gap: 16, alignItems: 'center' },
  topRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between' },
  pillTag: {
    backgroundColor: 'rgba(26, 17, 11, 0.65)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  tagText: { color: '#EDE3D2', fontSize: 13, fontWeight: '600' },
  mascotCard: {
    width: '100%',
    backgroundColor: 'rgba(26, 17, 11, 0.45)',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 159, 0, 0.3)',
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  bearArtwork: {
    width: 170,
    height: 170,
    marginBottom: 10,
  },
  mascotName: { fontSize: 24, color: '#EDE3D2', fontWeight: 'bold' },
  mascotStatus: { textAlign: 'center', color: '#D2DDD0', lineHeight: 20, marginTop: 4 },
  packCard: {
    width: '100%',
    backgroundColor: 'rgba(214, 226, 209, 0.92)',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#9BB295',
    padding: 18,
  },
  packTitle: { color: '#243325', fontSize: 17, fontWeight: 'bold' },
  packBody: { color: '#3A4D39', lineHeight: 21, fontSize: 14, marginTop: 4 },
  menuGrid: { width: '100%', gap: 12, marginTop: 4 },
  row: { flexDirection: 'row', gap: 12 },
  woodBtn: {
    flex: 1,
    backgroundColor: '#E7C996',
    borderWidth: 2,
    borderColor: '#B88B4A',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  btnText: { color: '#2E1F11', fontWeight: 'bold', fontSize: 16, letterSpacing: 0.3 },
});
