import React from 'react';
import { View, StyleSheet } from 'react-native';
import { T } from '@/src/components/ui';

export default function ShopScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.cabinInterior}>
        <View style={styles.shelf}>
          <View style={styles.itemBox}><T style={styles.itemIcon}>🧣</T></View>
          <View style={styles.itemBox}><T style={styles.itemIcon}>👓</T></View>
          <View style={styles.itemBox}><T style={styles.itemIcon}>🍯</T></View>
        </View>

        <View style={styles.banner}>
          <T style={styles.bannerText}>Coming Soon!</T>
        </View>

        <T kind="caption" style={styles.subtitle}>
          Save up your Honey Drops. Cozy accessories are arriving soon!
        </T>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3A2818', justifyContent: 'center', padding: 20 },
  cabinInterior: {
    backgroundColor: '#523A24',
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#2D1E11',
    padding: 24,
    alignItems: 'center',
    gap: 20,
  },
  shelf: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    width: '100%',
    paddingBottom: 16,
    borderBottomWidth: 4,
    borderBottomColor: '#2D1E11',
  },
  itemBox: {
    width: 70,
    height: 70,
    backgroundColor: '#735234',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemIcon: { fontSize: 30 },
  banner: {
    backgroundColor: '#F5EADB',
    borderWidth: 2,
    borderColor: '#CBB294',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 14,
  },
  bannerText: { fontSize: 18, fontWeight: 'bold', color: '#4A3319' },
  subtitle: { textAlign: 'center', color: '#D2BBA0', fontSize: 13 },
});
