import React, { useState, useRef } from 'react';
import { View, StyleSheet, TextInput, Animated, Keyboard } from 'react-native';
import { Screen, T, Button, Icon } from '@/src/components/ui';

export default function WorryPondScreen() {
  const [worry, setWorry] = useState('');
  const [isSkipping, setIsSkipping] = useState(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  const skipStone = () => {
    if (!worry.trim()) return;
    Keyboard.dismiss();
    setIsSkipping(true);

    // Animate the text shrinking, fading, and bouncing away like a skipping stone
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 0, duration: 1500, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 0.3, duration: 1500, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: -150, duration: 1500, useNativeDriver: true })
      ])
    ]).start(() => {
      // Reset after it "sinks"
      setWorry('');
      setIsSkipping(false);
      fadeAnim.setValue(1);
      scaleAnim.setValue(1);
      translateY.setValue(0);
    });
  };

  return (
    <Screen id="worry-pond" title="The Pond" subtitle="Skip a heavy thought across the water. It won't be saved.">
      <View style={styles.container}>
        
        <View style={styles.pondArea}>
          <Icon name="droplet" size={40} color="#4E6B50" style={styles.waterIcon} />
          <T kind="caption" style={styles.waterLabel}>Deep, quiet water.</T>

          <Animated.View style={[styles.stoneContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }, { translateY }] }]}>
            <TextInput
              style={styles.input}
              multiline
              placeholder="What are you holding onto?"
              placeholderTextColor="#7E8F7A"
              value={worry}
              onChangeText={setWorry}
              editable={!isSkipping}
            />
          </Animated.View>
        </View>

        <Button 
          title="Skip it away" 
          icon="wind" 
          onPress={skipStone} 
          disabled={!worry.trim() || isSkipping}
          style={styles.skipBtn}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingBottom: 40, justifyContent: 'space-between' },
  pondArea: { flex: 1, backgroundColor: '#1C261D', borderRadius: 30, borderWidth: 2, borderColor: '#2B3A2C', alignItems: 'center', justifyContent: 'center', padding: 20, marginTop: 20 },
  waterIcon: { position: 'absolute', top: '20%', opacity: 0.3 },
  waterLabel: { position: 'absolute', top: '30%', color: '#4E6B50', opacity: 0.5 },
  stoneContainer: { width: '100%', backgroundColor: '#384B39', borderRadius: 20, padding: 20, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
  input: { color: '#F4ECE1', fontSize: 18, lineHeight: 26, textAlign: 'center', minHeight: 100 },
  skipBtn: { marginTop: 30, height: 60 }
});
