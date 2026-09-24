import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { T, Icon } from '@/src/components/ui';
import { CompanionName } from '@/src/types/schema';

interface HoneyLoaderProps {
  message?: string;
  bear?: Extract<CompanionName, 'Sun' | 'Zen' | 'Sage'>;
}

export function HoneyLoader({ message = "Gathering honey...", bear = 'Sage' }: HoneyLoaderProps) {
  const fillAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fillAnim, {
          toValue: 100,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
        Animated.timing(fillAnim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: false,
        })
      ])
    ).start();
  }, [fillAnim]);

  const widthInterpolated = fillAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%']
  });

  const getBearIcon = () => {
    if (bear === 'Sun') return 'sun';
    if (bear === 'Zen') return 'wind';
    return 'feather'; // Sage
  };

  return (
    <View style={styles.container}>
      <View style={styles.potContainer}>
        <Icon name="archive" size={50} color="#E5A93C" />
        <T kind="heading" style={styles.honeyEmoji}>🍯</T>
      </View>

      <View style={styles.bearRow}>
        <Icon name={getBearIcon() as any} size={16} color="#A6B09D" />
        <T kind="caption" style={styles.bearText}>{bear} is {message.toLowerCase()}</T>
      </View>

      <View style={styles.barBackground}>
        <Animated.View style={[styles.honeyFill, { width: widthInterpolated }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#243325',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    position: 'absolute',
    top: 0, bottom: 0, left: 0, right: 0,
    zIndex: 999,
  },
  potContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  honeyEmoji: {
    fontSize: 24,
    position: 'absolute',
    bottom: -10,
    right: -10,
  },
  bearRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  bearText: {
    color: '#A6B09D',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  barBackground: {
    width: 200,
    height: 12,
    backgroundColor: '#1E291E',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#384B39',
    overflow: 'hidden',
  },
  honeyFill: {
    height: '100%',
    backgroundColor: '#E5A93C',
    borderRadius: 10,
  }
});
