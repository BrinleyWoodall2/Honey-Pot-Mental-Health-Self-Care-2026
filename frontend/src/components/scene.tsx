import React from 'react';
import { StyleSheet, View } from 'react-native';

export function Scene() {
  return (
    // Safe Mode: Uses a solid deep forest green instead of looking for external image files
    <View style={styles.background} />
  );
}

const styles = StyleSheet.create({
  background: { 
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#243325', 
  }
});
