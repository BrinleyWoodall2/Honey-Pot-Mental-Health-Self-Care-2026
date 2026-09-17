import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function ShopTab() {
  const [honeyDrops, setHoneyDrops] = useState(150); // Local balance metadata
  const [unlockedThemes, setUnlockedThemes] = useState<string[]>(['Warm Amber']);

  const shopItems = [
    { id: 'forest', title: '🌲 Deep Forest Moss Layout', cost: 50, desc: 'Changes UI highlights to soothing moss green tones.' },
    { id: 'ocean', title: '🌊 Midnight Ocean Theme', cost: 100, desc: 'Switches app container highlights to deep wave blue colors.' },
    { id: 'cosmic', title: '🌌 Cosmic Lavender Mode', cost: 150, desc: 'Transforms focus panels to a soft twilight purple look.' }
  ];

  const handlePurchase = (id: string, cost: number, title: string) => {
    if (unlockedThemes.includes(id)) {
      Alert.alert("Theme Active", "This interface customizer configuration is already running.");
      return;
    }
    if (honeyDrops < cost) {
      Alert.alert("Insufficient Drops", "Keep logging your boundaries in the Pond to earn more Honey Drops!");
      return;
    }
    setHoneyDrops(prev => prev - cost);
    setUnlockedThemes(prev => [...prev, id]);
    Alert.alert("Drop Spent 🎉", `${title} successfully unlocked locally on your device hardware.`);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.mainTitle}>🐻 The Honey Vault</Text>
      
      {/* XP BALANCE HUB DISPLAY */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Your Local Wallet Balance</Text>
        <Text style={styles.balanceValue}>🍯 {honeyDrops} Drops</Text>
        <Text style={styles.balanceSub}>Earn 10 drops for every secure self-care boundary entry committed.</Text>
      </View>

      <Text style={styles.sectionHeading}>🛒 Available Customizations</Text>
      {shopItems.map(item => (
        <View key={item.id} style={styles.shopCard}>
          <View style={styles.infoBlock}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemDesc}>{item.desc}</Text>
          </View>
          <TouchableOpacity 
            style={[styles.buyButton, unlockedThemes.includes(item.id) && styles.ownedButton]}
            onPress={() => handlePurchase(item.id, item.cost, item.title)}
          >
            <Text style={styles.buyButtonText}>
              {unlockedThemes.includes(item.id) ? 'Active' : `Spend ${item.cost}`}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF9', padding: 20 },
  mainTitle: { fontSize: 24, fontWeight: 'bold', color: '#5C3A21', marginTop: 40, marginBottom: 20, textAlign: 'center' },
  balanceCard: { backgroundColor: '#F5E6CA', padding: 20, borderRadius: 12, alignItems: 'center', marginBottom: 25 },
  balanceLabel: { fontSize: 13, color: '#704214', fontWeight: '600', textTransform: 'uppercase' },
  balanceValue: { fontSize: 28, fontWeight: 'bold', color: '#5C3A21', marginVertical: 8 },
  balanceSub: { fontSize: 11, color: '#8A624A', textAlign: 'center' },
  sectionHeading: { fontSize: 18, fontWeight: '700', color: '#704214', marginBottom: 15 },
  shopCard: { backgroundColor: '#FFF', padding: 15, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#E8E8E8' },
  infoBlock: { width: '65%' },
  itemTitle: { fontSize: 15, fontWeight: '600', color: '#333' },
  itemDesc: { fontSize: 12, color: '#777', marginTop: 4, lineHeight: 16 },
  buyButton: { backgroundColor: '#E4A853', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
  ownedButton: { backgroundColor: '#5C3A21' },
  buyButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 13 }
});
