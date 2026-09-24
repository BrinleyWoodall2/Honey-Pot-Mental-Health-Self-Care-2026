import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { T } from '@/src/components/ui';
import { recommendTherapy, TherapyRecommendation } from '@/src/utils/therapyMatcher';

const PRESET_ISSUES = [
  'Anxiety',
  'ADHD / ADD',
  'PTSD / Trauma',
  'OSDD / DID (System Support)',
  'OCD & Rumination (ERP focus)',
  'ASD (Autism Spectrum & Sensory)'
];

export default function FocusSetupScreen() {
  const router = useRouter();
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [quizResults, setQuizResults] = useState<TherapyRecommendation[] | null>(null);

  const toggleIssue = (issue: string) => {
    setSelectedIssues(prev => 
      prev.includes(issue) ? prev.filter(i => i !== issue) : [...prev, issue]
    );
  };

  const addCustomIssue = () => {
    if (customInput.trim() && !selectedIssues.includes(customInput.trim())) {
      setSelectedIssues(prev => [...prev, customInput.trim()]);
      setCustomInput('');
    }
  };

  const runQuizAndSave = async () => {
    if (selectedIssues.length === 0) {
      Alert.alert('Selection Required', 'Please pick or type at least one focus area.');
      return;
    }

    const matches = recommendTherapy(selectedIssues);
    setQuizResults(matches);

    // Save to local storage
    try {
      await AsyncStorage.setItem('honey_focus_areas', JSON.stringify(selectedIssues));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <T kind="heading" style={styles.title}>Your Focus & Therapy Match</T>
        <T kind="caption" style={styles.subtitle}>Select what you are navigating, or add your own.</T>

        <View style={styles.chipContainer}>
          {PRESET_ISSUES.map(issue => {
            const isSelected = selectedIssues.includes(issue);
            return (
              <TouchableOpacity 
                key={issue} 
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => toggleIssue(issue)}
              >
                <T style={[styles.chipText, isSelected && styles.chipTextSelected]}>{issue}</T>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Custom Input */}
        <View style={styles.customRow}>
          <TextInput
            style={styles.input}
            placeholder="Type custom issue (e.g. Burnout)..."
            placeholderTextColor="#8C7A6B"
            value={customInput}
            onChangeText={setCustomInput}
          />
          <TouchableOpacity style={styles.addButton} onPress={addCustomIssue}>
            <T style={styles.addText}>Add</T>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.quizButton} onPress={runQuizAndSave}>
          <T style={styles.quizButtonText}>Find My Therapy Modality Match 🧭</T>
        </TouchableOpacity>

        {/* Quiz Results Modal/Box */}
        {quizResults && (
          <View style={styles.resultsBox}>
            <T kind="heading" style={styles.resultsTitle}>Recommended Modalities for You:</T>
            {quizResults.map((rec, index) => (
              <View key={index} style={styles.recItem}>
                <T style={styles.recModality}>✨ {rec.modality}</T>
                <T kind="caption" style={styles.recDesc}>{rec.description}</T>
              </View>
            ))}
            <TouchableOpacity 
              style={styles.continueButton} 
              onPress={() => router.replace('/(tabs)')}
            >
              <T style={styles.continueText}>Enter the Clearing 🌲</T>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EAD7BD' },
  content: { padding: 24, paddingTop: 60, alignItems: 'center', gap: 16 },
  title: { fontSize: 22, color: '#3B291A', fontWeight: 'bold' },
  subtitle: { color: '#7E6D5C', textAlign: 'center', marginBottom: 10 },
  chipContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  chip: {
    backgroundColor: '#F5EADB',
    borderWidth: 1,
    borderColor: '#D8BE9B',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chipSelected: { backgroundColor: '#E5A93C', borderColor: '#B08848' },
  chipText: { color: '#5C4734', fontSize: 13 },
  chipTextSelected: { color: '#243325', fontWeight: 'bold' },
  customRow: { flexDirection: 'row', width: '100%', gap: 8, marginTop: 10 },
  input: {
    flex: 1,
    backgroundColor: '#F5EADB',
    borderWidth: 1,
    borderColor: '#D8BE9B',
    borderRadius: 12,
    paddingHorizontal: 14,
    color: '#3B291A',
  },
  addButton: {
    backgroundColor: '#D8BE9B',
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  addText: { color: '#3B291A', fontWeight: 'bold' },
  quizButton: {
    backgroundColor: '#E5A93C',
    width: '100%',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },
  quizButtonText: { color: '#243325', fontWeight: 'bold', fontSize: 15 },
  resultsBox: {
    width: '100%',
    backgroundColor: '#F5EADB',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#CBB294',
    padding: 16,
    gap: 12,
    marginTop: 10,
  },
  resultsTitle: { fontSize: 16, color: '#4A3319' },
  recItem: { borderLeftWidth: 3, borderLeftColor: '#E5A93C', paddingLeft: 8, gap: 2 },
  recModality: { fontWeight: 'bold', color: '#3B291A', fontSize: 14 },
  recDesc: { color: '#6B5A4B' },
  continueButton: {
    backgroundColor: '#526E53',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  continueText: { color: '#FFF', fontWeight: 'bold' },
});
