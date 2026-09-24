import React from 'react';
import { Text, TextProps, StyleSheet, View } from 'react-native';

interface TProps extends TextProps {
  kind?: 'heading' | 'caption' | 'body';
}

export function T({ kind = 'body', style, children, ...props }: TProps) {
  let kindStyle = styles.body;
  if (kind === 'heading') kindStyle = styles.heading;
  if (kind === 'caption') kindStyle = styles.caption;

  return (
    <Text style={[kindStyle, style]} {...props}>
      {children}
    </Text>
  );
}

export function Icon({ name, size = 20, color = '#EDE3D2' }: { name?: string; size?: number; color?: string }) {
  const getEmoji = (n?: string) => {
    switch (n) {
      case 'sun': return '☀️';
      case 'wind': return '🍃';
      case 'feather': return '🪶';
      case 'archive': return '🏺';
      case 'settings': return '⚙️';
      case 'shop': return '👜';
      case 'book': return '📖';
      default: return '✨';
    }
  };

  return <Text style={{ fontSize: size, color }}>{getEmoji(name)}</Text>;
}

const styles = StyleSheet.create({
  body: { fontSize: 15, color: '#EDE3D2' },
  heading: { fontSize: 20, fontWeight: 'bold', color: '#EDE3D2' },
  caption: { fontSize: 12, color: '#B2C2AF' },
});
