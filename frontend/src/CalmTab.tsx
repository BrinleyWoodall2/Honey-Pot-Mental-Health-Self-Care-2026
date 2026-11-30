import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Animated, Easing } from 'react-native';

export default function CalmTab() {
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Rest'>('Inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);
  
  // Somatic scale engine array tracking configuration
  const scaleValue = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isBreathing) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            // Cycle through the Box Breathing clinical regulation sequence loop (4-4-4-4 technique)
            if (breathPhase === 'Inhale') { setBreathPhase('Hold'); return 4; }
            if (breathPhase === 'Hold') { setBreathPhase('Exhale'); return 4; }
            if (breathPhase === 'Exhale') { setBreathPhase('Rest'); return 4; }
            if (breathPhase === 'Rest') { setBreathPhase('Inhale'); return 4; }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isBreathing, breathPhase]);

  // Handle tactile expansion animations to guide biological pacing mechanics
  useEffect(() => {
    if (isBreathing) {
      if (breathPhase === 'Inhale') {
        Animated.timing(scaleValue, { toValue: 1.5, duration: 4000, easing: Easing.linear, useNativeDriver: true }).start();
      } else if (breathPhase === 'Exhale') {
        Animated.timing(scaleValue, { toValue: 1.0, duration: 4000, easing: Easing.linear, useNativeDriver: true }).start();
      }
    } else {
      Animated.spring(scaleValue, { toValue: 1.0, useNativeDriver: true }).start();
    }
  }, [isBreathing, breathPhase]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧘 Grounding Space</Text>
      <Text style={styles.subText}>Box Breathing routine for rapid prefrontal cortex stabilization.</Text>
      
      {/* ANIMATED SOMATIC RING VISUALIZER */}
      <View style={styles.ringContainer}>
        <Animated.View style={[styles.breathingRing, { transform: [{ scale: scaleValue }] }, breathPhase === 'Hold' && styles.ringHold, breathPhase === 'Exhale' && styles.ringExhale]} />
        <View style={styles.centerLabelContainer}>
          <Text style={styles.phaseLabel}>{isBreathing ? breathPhase : 'Ready'}</Text>
          <Text style={styles.counterLabel}>{isBreathing ? `${secondsLeft}s` : '••'}</Text>
        </View>
      </View>

      {/* CONTROL INTERFACES */}
      <TouchableOpacity style={[styles.actionButton, isBreathing && styles.activeButton]} onPress={() => { setIsBreathing(!isBreathing); setBreathPhase('Inhale'); setSecondsLeft(4); }}>
        <Text style={styles.actionButtonText}>{isBreathing ? 'Halt Grounding Session' : 'Begin Box Breathing'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF9', alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#5C3A21', marginBottom: 8 },
  subText: { fontSize: 13, color: '#777', textAlign: 'center', marginHorizontal: 20, marginBottom: 40, lineHeight: 18 },
  ringContainer: { width: 220, height: 220, alignItems: 'center', justifyContent: 'center', marginBottom: 50 },
  breathingRing: { width: 140, height: 140, borderRadius: 70, backgroundColor: '#F5E6CA', borderColor: '#E4A853', borderWidth: 4, position: 'absolute', opacity: 0.8 },
  ringHold: { borderColor: '#A0522D', backgroundColor: '#EADBC8' },
  ringExhale: { borderColor: '#CD853F' },
  centerLabelContainer: { alignItems: 'center', justifyContent: 'center', zIndex: 10 },
  phaseLabel: { fontSize: 18, fontWeight: '700', color: '#5C3A21', textTransform: 'uppercase', letterSpacing: 1 },
  counterLabel: { fontSize: 24, fontWeight: 'bold', color: '#704214', marginTop: 4 },
  actionButton: { backgroundColor: '#E4A853', paddingVertical: 14, paddingHorizontal: 32, borderRadius: 25, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  activeButton: { backgroundColor: '#5C3A21' },
  actionButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 }
});
