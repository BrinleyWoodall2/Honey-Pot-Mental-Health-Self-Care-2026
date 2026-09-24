import React from 'react';
import { ScrollView, StyleSheet, Linking, View } from 'react-native';
import { Screen, T, Card, Button, Icon } from '@/src/components/ui';

const RESOURCES = [
  { name: '988 Suicide & Crisis Lifeline', contact: '988', type: 'tel', region: 'US & Canada' },
  { name: 'Crisis Text Line', contact: '741741', type: 'sms', region: 'US & Canada' },
  { name: 'Samaritans', contact: '116 123', type: 'tel', region: 'UK & Ireland' },
  { name: 'Lifeline Australia', contact: '13 11 14', type: 'tel', region: 'Australia' },
];

export default function HelpScreen() {
  return (
    <Screen id="help-screen" title="Support & Help" subtitle="You don't have to carry it alone.">
      <ScrollView contentContainerStyle={styles.container}>
        <Card style={styles.warningCard}>
          <View style={styles.headerRow}>
            <Icon name="shield-alert" size={24} color="#D97757" />
            <T kind="heading" style={{ color: '#D97757', fontSize: 18 }}>Honey Pot is not a clinic.</T>
          </View>
          <T kind="body" style={styles.warningText}>
            This app is a self-care journal. It cannot provide medical treatment, diagnosis, or crisis intervention. If you or the system are in danger, please use the resources below.
          </T>
        </Card>

        {RESOURCES.map((res, i) => (
          <Card key={i} style={styles.resourceCard}>
            <T kind="heading" style={styles.resName}>{res.name}</T>
            <T kind="caption" style={styles.resRegion}>{res.region}</T>
            <Button 
              title={`${res.type === 'tel' ? 'Call' : 'Text'} ${res.contact}`} 
              icon={res.type === 'tel' ? 'phone' : 'message-circle'} 
              onPress={() => Linking.openURL(`${res.type}:${res.contact}`)}
              style={styles.btn}
            />
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 40, gap: 16 },
  warningCard: { borderColor: '#D97757', borderWidth: 2, backgroundColor: '#382622' },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  warningText: { color: '#F1DCD6', lineHeight: 22 },
  resourceCard: { backgroundColor: '#2B3A2C', borderColor: '#435744' },
  resName: { color: '#EDE3D2', fontSize: 18, marginBottom: 4 },
  resRegion: { color: '#A6B09D', marginBottom: 16 },
  btn: { width: '100%' }
});
