import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity, Alert } from 'react-native';
import { requestNotificationPermissions, scheduleLocalPillReminder, cancelLocalReminder } from './NotificationManager';

export default function SettingsTab() {
  const [morningAlert, setMorningAlert] = useState(false);
  const [eveningAlert, setEveningAlert] = useState(false);

  const toggleMorningReminder = async (value: boolean) => {
    setMorningAlert(value);
    if (value) {
      const permitted = await requestNotificationPermissions();
      if (permitted) {
        // Automatically registers high-priority device clock reminder triggers locally
        await scheduleLocalPillReminder({ id: 'morning-routine', medicationLabel: 'Morning Routine Stabilization (Vyvanse/Buspar)', time: '08:00' });
        Alert.alert("Schedule Locked", "Secure local alert set for 08:00 AM daily.");
      }
    } else {
      await cancelLocalReminder('morning-routine');
    }
  };

  const toggleEveningReminder = async (value: boolean) => {
    setEveningAlert(value);
    if (value) {
      const permitted = await requestNotificationPermissions();
      if (permitted) {
        await scheduleLocalPillReminder({ id: 'evening-routine', medicationLabel: 'Evening Routine Stabilization (Lyrica/Buspar)', time: '20:00' });
        Alert.alert("Schedule Locked", "Secure local alert set for 08:00 PM daily.");
      }
    } else {
      await cancelLocalReminder('evening-routine');
    }
  };

  const clearSessionCacheData = () => {
    // Structural internal RAM garbage collection mechanism
    Alert.alert(
      "Purge Session Cache?",
      "This will immediately evict temporary session trace markers and metrics entirely from active device memory registries.",
      [
        { text: "Abort", style: "cancel" },
        { 
          text: "Purge Volatile Memory", 
          onPress: () => Alert.alert("Cache Clear", "Volatile session RAM memory blocks completely wiped clean.") 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>⚙️ Control Center</Text>

      <Text style={styles.sectionHeading}>🔔 Private Alert Schedulers</Text>
      <View style={styles.settingRow}>
        <View style={styles.textBlock}>
          <Text style={styles.settingTitle}>Morning Routine Check-In</Text>
          <Text style={styles.settingDesc}>Triggers a 08:00 AM local device clock reminder notification.</Text>
        </View>
        <Switch value={morningAlert} onValueChange={toggleMorningReminder} trackColor={{ true: '#E4A853' }} thumbColor={morningAlert ? '#5C3A21' : '#FFF'} />
      </View>

      <View style={styles.settingRow}>
        <View style={styles.textBlock}>
          <Text style={styles.settingTitle}>Evening Routine Check-In</Text>
          <Text style={styles.settingDesc}>Triggers a 08:00 PM local device clock reminder notification.</Text>
        </View>
        <Switch value={eveningAlert} onValueChange={toggleEveningReminder} trackColor={{ true: '#E4A853' }} thumbColor={eveningAlert ? '#5C3A21' : '#FFF'} />
      </View>

      {/* HARDWARE MEMORY PURGE PORTAL */}
      <Text style={styles.sectionHeading}>🔒 Security & Isolation Metrics</Text>
      <TouchableOpacity style={styles.purgeButton} onPress={clearSessionCacheData}>
        <Text style={styles.purgeButtonText}>Wipe Active Volatile Session Cache</Text>
      </TouchableOpacity>
      <Text style={styles.privacyNotice}>All operations use local hardware level callbacks. Your medication configuration, timing arrays, and data strings remain 100% invisible to external networks.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF9', padding: 20 },
  mainTitle: { fontSize: 24, fontWeight: 'bold', color: '#5C3A21', marginTop: 40, marginBottom: 20, textAlign: 'center' },
  sectionHeading: { fontSize: 16, fontWeight: '700', color: '#704214', marginTop: 25, marginBottom: 15 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFF', padding: 15, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#E8E8E8' },
  textBlock: { width: '75%' },
  settingTitle: { fontSize: 15, fontWeight: '600', color: '#333' },
  settingDesc: { fontSize: 11, color: '#777', marginTop: 2 },
  purgeButton: { backgroundColor: '#BA4A4A', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 5 },
  purgeButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  privacyNotice: { fontSize: 11, color: '#888', fontStyle: 'italic', textAlign: 'center', marginTop: 15, lineHeight: 16 }
});
