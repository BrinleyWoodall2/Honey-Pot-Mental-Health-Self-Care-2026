import React, { useState } from 'react';
import { View, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { T } from '@/src/components/ui';
import { VoiceAssistantHelper } from '@/src/utils/voiceService';

export default function JournalEntryScreen() {
  const router = useRouter();
  const [entry, setEntry] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const toggleVoiceRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      VoiceAssistantHelper.startListening((transcribedText) => {
        setEntry(prev => prev + ' ' + transcribedText);
      });
      Alert.alert('🎙️ Voice Assistant', 'Listening... Speak your thoughts clearly.');
    } else {
      setIsRecording(false);
      VoiceAssistantHelper.stopListening();
    }
  };

  const saveEntry = async () => {
    if (!entry.trim()) {
      Alert.alert('Empty Entry', 'Please write or dictate a few thoughts before saving.');
      return;
    }

    try {
      const stored = await AsyncStorage.getItem('honey_journals');
      const journals = stored ? JSON.parse(stored) : [];
      const newEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        text: entry.trim(),
      };

      await AsyncStorage.setItem('honey_journals', JSON.stringify([newEntry, ...journals]));
      Alert.alert('Saved', 'Your thoughts are safely tucked away in the clearing.');
      router.back();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <T kind="heading" style={styles.title}>Write your thoughts...</T>
          <TouchableOpacity 
            style={[styles.micButton, isRecording && styles.micActive]} 
            onPress={toggleVoiceRecording}
          >
            <T style={styles.micText}>{isRecording ? '⏹️ Stop' : '🎙️ Mic'}</T>
          </TouchableOpacity>
        </View>

        {/* Leaf-Green Parchment Card */}
        <View style={styles.parchmentCard}>
          <TextInput
            style={styles.input}
            multiline
            numberOfLines={8}
            placeholder="Let your thoughts flow freely here, or tap Mic to dictate..."
            placeholderTextColor="#5C6E55"
            value={entry}
            onChangeText={setEntry}
          />
        </View>

        {/* Save Entry Button */}
        <TouchableOpacity style={styles.saveButton} onPress={saveEntry}>
          <T style={styles.saveButtonText}>Save Entry</T>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3B4D3C' },
  scrollContent: { padding: 24, paddingTop: 60, alignItems: 'center', gap: 20 },
  headerRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, color: '#EDE3D2', fontWeight: 'bold' },
  micButton: { backgroundColor: '#D6E2D1', borderWidth: 1, borderColor: '#9BB295', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
  micActive: { backgroundColor: '#E5A93C' },
  micText: { fontSize: 13, fontWeight: 'bold', color: '#2C3A2A' },
  parchmentCard: {
    width: '100%',
    minHeight: 220,
    backgroundColor: '#D6E2D1',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#9BB295',
    padding: 16,
    elevation: 2,
  },
  input: { fontSize: 16, color: '#2C3A2A', lineHeight: 26, textAlignVertical: 'top' },
  saveButton: {
    width: '70%',
    backgroundColor: '#E5A93C',
    borderWidth: 2,
    borderColor: '#B08848',
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    elevation: 2,
  },
  saveButtonText: { color: '#243325', fontSize: 16, fontWeight: 'bold' },
});
