import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { T } from '@/src/components/ui';
import { getPillReminders, savePillReminder, deletePillReminder, PillReminderItem } from '@/src/notifications/pillReminder';

export default function PillRemindersScreen() {
  const router = useRouter();
  const [reminders, setReminders] = useState<PillReminderItem[]>([]);
  const [name, setName] = useState('');
  const [time, setTime] = useState('09:00');
  const [cycleLinked, setCycleLinked] = useState(false);
  const [cyclePhase, setCyclePhase] = useState<'follicular' | 'ovulation' | 'luteal' | 'menstrual'>('follicular');

  useEffect(() => {
    loadReminders();
  }, []);

  const loadReminders = async () => {
    const items = await getPillReminders();
    setReminders(items);
  };

  const handleAddReminder = async () => {
    if (!name.trim()) {
      Alert.alert('Name Required', 'Please enter a name for your medication or supplement.');
      return;
    }

    const newReminder: PillReminderItem = {
      id: Date.now().toString(),
      name: name.trim(),
      time,
      frequency: 'daily',
      cycleLinked,
      cyclePhase: cycleLinked ? cyclePhase : undefined,
      enabled: true,
    };

    const updated = await savePillReminder(newReminder);
    setReminders(updated);
    setName('');
    setCycleLinked(false);
    Alert.alert('Saved Locally', 'Reminder scheduled. Remember: this data stays exclusively on your device.');
  };

  const handleToggle = async (item: PillReminderItem) => {
    const updatedItem = { ...item, enabled: !item.enabled };
    const updated = await savePillReminder(updatedItem);
    setReminders(updated);
  };

  const handleDelete = async (id: string) => {
    const updated = await deletePillReminder(id);
    setReminders(updated);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <T kind="heading" style={styles.title}>Pill & Supplement Reminders</T>
        <T kind="caption" style={styles.subtitle}>
          Optional local tracking. Data is never persisted to cloud servers.
        </T>

        {/* Add Reminder Card */}
        <View style={styles.card}>
          <T style={styles.label}>Medication / Supplement Name</T>
          <TextInput
            style={styles.input}
            placeholder="e.g. Daily Vitamin / SSRI"
            placeholderTextColor="#8C7A6B"
            value={name}
            onChangeText={setName}
          />

          <T style={styles.label}>Time (HH:MM 24hr)</T>
          <TextInput
            style={styles.input}
            placeholder="09:00"
            placeholderTextColor="#8C7A6B"
            value={time}
            onChangeText={setTime}
          />

          <View style={styles.row}>
            <T style={styles.label}>Link to Cycle Phase (Session Only)</T>
            <Switch
              value={cycleLinked}
              onValueChange={setCycleLinked}
              trackColor={{ false: '#C7B198', true: '#E5A93C' }}
            />
          </View>

          {cycleLinked && (
            <View style={styles.phaseSelector}>
              {(['follicular', 'ovulation', 'luteal', 'menstrual'] as const).map(phase => (
                <TouchableOpacity
                  key={phase}
                  style={[styles.phaseChip, cyclePhase === phase && styles.phaseChipSelected]}
                  onPress={() => setCyclePhase(phase)}
                >
                  <T style={[styles.phaseText, cyclePhase === phase && styles.phaseTextSelected]}>
                    {phase}
                  </T>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <TouchableOpacity style={styles.addButton} onPress={handleAddReminder}>
            <T style={styles.addButtonText}>Add Reminder</T>
          </TouchableOpacity>
        </View>

        {/* Existing Reminders List */}
        <T kind="heading" style={[styles.title, { fontSize: 18, marginTop: 10 }]}>Active Reminders</T>
        {reminders.length === 0 ? (
          <T kind="caption" style={{ textAlign: 'center', marginVertical: 10 }}>No reminders set yet.</T>
        ) : (
          reminders.map(item => (
            <View key={item.id} style={styles.reminderItem}>
              <View style={{ flex: 1 }}>
                <T style={styles.reminderName}>{item.name}</T>
                <T kind="caption" style={styles.reminderDetails}>
                  ⏰ {item.time} {item.cycleLinked ? `• 🌙 Phase: ${item.cyclePhase}` : ''}
                </T>
              </View>
              <Switch
                value={item.enabled}
                onValueChange={() => handleToggle(item)}
                trackColor={{ false: '#C7B198', true: '#E5A93C' }}
              />
              <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteBtn}>
                <T style={{ color: '#C86D51', fontWeight: 'bold' }}>✕</T>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3B4D3C' },
  content: { padding: 24, paddingTop: 60, gap: 16 },
  title: { fontSize: 22, color: '#EDE3D2', fontWeight: 'bold' },
  subtitle: { color: '#B2C2AF', marginBottom: 10 },
  card: {
    backgroundColor: '#D6E2D1',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#9BB295',
    padding: 18,
    gap: 12,
  },
  label: { color: '#2C3A2A', fontWeight: 'bold', fontSize: 14 },
  input: {
    backgroundColor: '#F5EADB',
    borderWidth: 1,
    borderColor: '#D8BE9B',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#3B291A',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  phaseSelector: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  phaseChip: {
    backgroundColor: '#F5EADB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D8BE9B',
  },
  phaseChipSelected: { backgroundColor: '#E5A93C', borderColor: '#B08848' },
  phaseText: { fontSize: 12, color: '#5C4734' },
  phaseTextSelected: { color: '#243325', fontWeight: 'bold' },
  addButton: {
    backgroundColor: '#E5A93C',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  addButtonText: { color: '#243325', fontWeight: 'bold', fontSize: 15 },
  reminderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D6E2D1',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#9BB295',
    marginBottom: 8,
  },
  reminderName: { fontSize: 16, fontWeight: 'bold', color: '#2C3A2A' },
  reminderDetails: { color: '#5C6E55', fontSize: 12, marginTop: 2 },
  deleteBtn: { marginLeft: 12, padding: 6 },
});
