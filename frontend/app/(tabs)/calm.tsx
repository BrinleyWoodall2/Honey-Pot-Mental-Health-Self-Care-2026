import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { T } from '@/src/components/ui';

interface TaskItem {
  id: string;
  title: string;
  category: string;
  completed: boolean;
}

const DEFAULT_TASKS: TaskItem[] = [
  { id: '1', title: 'Deep breathing (2 min)', category: 'Quick Boost', completed: false },
  { id: '2', title: 'Drink a glass of water', category: 'Quick Boost', completed: false },
  { id: '3', title: '5-minute stretch or walk', category: 'Movement', completed: false },
  { id: '4', title: 'Doodle or sketch for a moment', category: 'Creative', completed: false },
  { id: '5', title: 'Count 5 things you can see', category: 'Mindful', completed: false },
  { id: '6', title: 'Send a kind text to a friend', category: 'Social', completed: false },
];

export default function CalmScreen() {
  const [tasks, setTasks] = useState<TaskItem[]>(DEFAULT_TASKS);
  const [customTaskTitle, setCustomTaskTitle] = useState('');
  const [honeyDrops, setHoneyDrops] = useState(0);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem('honey_coping_tasks');
      if (savedTasks) setTasks(JSON.parse(savedTasks));

      const savedWallet = await AsyncStorage.getItem('honey_wallet');
      if (savedWallet) {
        const wallet = JSON.parse(savedWallet);
        setHoneyDrops(wallet.honeyDrops || 0);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleTask = async (id: string) => {
    const updated = tasks.map(t => {
      if (t.id === id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });

    setTasks(updated);
    await AsyncStorage.setItem('honey_coping_tasks', JSON.stringify(updated));

    // Reward Honey Drops if newly completed
    const target = updated.find(t => t.id === id);
    if (target && target.completed) {
      const newDrops = honeyDrops + 1;
      setHoneyDrops(newDrops);
      await AsyncStorage.setItem('honey_wallet', JSON.stringify({ honeyDrops: newDrops }));
      Alert.alert('🍯 Honey Drop Earned!', 'Great job taking a gentle step for yourself.');
    }
  };

  const addCustomTask = async () => {
    if (!customTaskTitle.trim()) return;

    const newTask: TaskItem = {
      id: Date.now().toString(),
      title: customTaskTitle.trim(),
      category: 'Custom',
      completed: false,
    };

    const updated = [newTask, ...tasks];
    setTasks(updated);
    setCustomTaskTitle('');
    await AsyncStorage.setItem('honey_coping_tasks', JSON.stringify(updated));
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <T kind="heading" style={styles.title}>Dopamine Diversions</T>
        <T kind="caption" style={styles.subtitle}>
          Gentle activities to help shift focus. Complete tasks to earn Honey Drops 🍯
        </T>

        {/* Custom Task Input */}
        <View style={styles.customRow}>
          <TextInput
            style={styles.input}
            placeholder="Type your own custom diversion..."
            placeholderTextColor="#5C6E55"
            value={customTaskTitle}
            onChangeText={setCustomTaskTitle}
          />
          <TouchableOpacity style={styles.addButton} onPress={addCustomTask}>
            <T style={styles.addButtonText}>Add Task</T>
          </TouchableOpacity>
        </View>

        {/* Task List */}
        <View style={styles.taskList}>
          {tasks.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[styles.taskCard, item.completed && styles.taskCompleted]}
              onPress={() => toggleTask(item.id)}
            >
              <T style={[styles.taskTitle, item.completed && styles.taskTitleCompleted]}>
                {item.completed ? '✅ ' : '🔲 '} {item.title}
              </T>
              <T kind="caption" style={styles.categoryBadge}>{item.category}</T>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3B4D3C' },
  content: { padding: 24, paddingTop: 60, gap: 16 },
  title: { fontSize: 24, color: '#EDE3D2', fontWeight: 'bold' },
  subtitle: { color: '#B2C2AF', marginBottom: 6 },
  customRow: { flexDirection: 'row', gap: 8, width: '100%' },
  input: {
    flex: 1,
    backgroundColor: '#D6E2D1',
    borderWidth: 1,
    borderColor: '#9BB295',
    borderRadius: 12,
    paddingHorizontal: 14,
    color: '#2C3A2A',
  },
  addButton: {
    backgroundColor: '#E5A93C',
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  addButtonText: { color: '#243325', fontWeight: 'bold' },
  taskList: { gap: 10, marginTop: 10 },
  taskCard: {
    backgroundColor: '#D6E2D1',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#9BB295',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskCompleted: { backgroundColor: '#B8CDB3', opacity: 0.8 },
  taskTitle: { fontSize: 15, color: '#2C3A2A', fontWeight: '500', flex: 1 },
  taskTitleCompleted: { textDecorationLine: 'line-through', color: '#5C6E55' },
  categoryBadge: { fontSize: 11, color: '#5C6E55', backgroundColor: '#C8D9C2', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
});
