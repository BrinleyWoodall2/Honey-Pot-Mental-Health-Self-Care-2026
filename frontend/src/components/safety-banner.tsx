import React from 'react';
import { View, StyleSheet, Linking } from 'react-native';
import { Button, Card, Icon, T } from '@/src/components/ui';

interface SafetyCheckProps {
  textInput: string;
  onDismiss: () => void;
}

// Common distress and crisis flags requiring immediate human support
const CRISIS_PATTERNS = [
  /\b(suicide|kill myself|end it all|want to die|self harm)\b/i,
  /\b(hurt someone|kill someone|homicid)\b/i,
];

export function SafetyCrisisBanner({ textInput, onDismiss }: SafetyCheckProps) {
  const isTriggered = CRISIS_PATTERNS.some((pattern) => pattern.test(textInput));

  if (!isTriggered) {
    return null;
  }

  return (
    <Card style={styles.container} testID="crisis-interceptor-card">
      <View style={styles.header}>
        <Icon name="shield-alert" size={24} color="#D97757" />
        <T kind="heading" style={styles.title}>Support is available</T>
      </View>
      <T kind="body" style={styles.body}>
        It looks like you might be going through a really tough time right now. Honey Pot is a self-care journal, not clinical support. Please reach out to someone who can help.
      </T>
      <View style={styles.buttonGroup}>
        <Button title="Call 988" icon="phone" onPress={() => Linking.openURL('tel:988')} style={styles.actionBtn} />
        <Button title="Text 741741" icon="message-circle" secondary onPress={() => Linking.openURL('sms:741741')} style={styles.actionBtn} />
      </View>
      <Button title="Return to journal" secondary onPress={onDismiss} style={styles.returnBtn} />
    </Card>
  );
}

const styles = StyleSheet.create({
  container: { borderLeftWidth: 4, borderLeftColor: '#D97757', marginVertical: 10, padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  title: { fontSize: 18, color: '#D97757' },
  body: { fontSize: 14, lineHeight: 20, marginBottom: 16 },
  buttonGroup: { gap: 10, marginBottom: 10 },
  actionBtn: { width: '100%' },
  returnBtn: { marginTop: 4 },
});
