import { Alert, Platform } from 'react-native';

// Note: Requires react-native-voice or expo-speech-recognition depending on native build.
// This utility provides a safe wrapper interface for voice transcription logging.

export async function requestVoicePermission(): Promise<boolean> {
  if (Platform.OS === 'web') {
    Alert.alert('Web Notice', 'Voice recording is optimized for native mobile builds.');
    return false;
  }
  // Native permission request placeholder
  return true;
}

export const VoiceAssistantHelper = {
  async startListening(onTranscription: (text: string) => void) {
    const hasPermission = await requestVoicePermission();
    if (!hasPermission) return;

    // Placeholder for live audio-to-text processing stream
    // In production native build, this binds to native audio engine speech hooks.
    console.log('Listening for voice input...');
  },
  
  stopListening() {
    console.log('Stopped listening.');
  }
};
