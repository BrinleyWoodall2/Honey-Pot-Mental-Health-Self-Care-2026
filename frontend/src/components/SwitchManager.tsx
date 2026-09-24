import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { T, Icon, Card } from '@/src/components/ui';

interface SystemMember {
  id: string;
  name: string;
}

export function SwitchManager({ onSwitchLogged }: { onSwitchLogged?: (id: string, coCon: string[]) => void }) {
  // Defaults to Brinley if no custom roster has been saved yet
  const [members, setMembers] = useState<SystemMember[]>([{ id: 'host', name: 'Brinley' }]);
  const [primary, setPrimary] = useState<string>('host');
  const [coCon, setCoCon] = useState<string[]>([]);
  const [rapidAlert, setRapidAlert] = useState<boolean>(false);
  const [switchLog, setSwitchLog] = useState<number[]>([]);

  // Load the dynamic roster from Settings
  useEffect(() => {
    const loadMembers = async () => {
      try {
        const stored = await AsyncStorage.getItem('honey_system_members');
        if (stored) {
          const parsedMembers = JSON.parse(stored);
          if (parsedMembers.length > 0) {
            setMembers(parsedMembers);
            // If the current primary was deleted in settings, fallback to the first person in the list
            if (!parsedMembers.find((m: SystemMember) => m.id === primary)) {
              setPrimary(parsedMembers[0].id);
            }
          }
        }
      } catch (e) {
        console.error('Failed to load system members', e);
      }
    };
    loadMembers();
  }, []);

  const handleSelectMember = (id: string) => {
    if (id === primary) return;

    const now = Date.now();
    const recent = [...switchLog.filter(t => now - t < 15 * 60 * 1000), now];
    setSwitchLog(recent);

    if (recent.length >= 3) {
      setRapidAlert(true);
    }

    setPrimary(id);
    if (onSwitchLogged) onSwitchLogged(id, coCon);
  };

  const toggleCoCon = (id: string) => {
    if (id === primary) return;
    const next = coCon.includes(id) ? coCon.filter(m => m !== id) : [...coCon, id];
    setCoCon(next);
    if (onSwitchLogged) onSwitchLogged(primary, next);
  };

  return (
    <View style={styles.container}>
      <T kind="caption" style={styles.sectionHeader}>WHO IS AT THE FRONT?</T>
      
      {rapidAlert && (
        <Card style={styles.groundingNotice}>
          <View style={styles.alertRow}>
            <Icon name="feather" size={18} color="#D97757" />
            <T kind="body" style={styles.alertText}>
              Fast shifts detected. Take a gentle breath if you need grounding.
            </T>
          </View>
          <Pressable onPress={() => setRapidAlert(false)} style={styles.dismissBtn}>
            <T kind="caption" style={{ color: '#D97757' }}>Dismiss</T>
          </Pressable>
        </Card>
      )}

      <View style={styles.chipsRow}>
        {members.map(m => {
          const isPrimary = m.id === primary;
          const isCo = coCon.includes(m.id);
          return (
            <Pressable
              key={m.id}
              onPress={() => handleSelectMember(m.id)}
              onLongPress={() => toggleCoCon(m.id)}
              style={[
                styles.memberChip,
                isPrimary && { borderColor: '#E5A93C', backgroundColor: '#3D3425' },
                isCo && { borderColor: '#8EA68B', borderStyle: 'dashed' },
              ]}
            >
              <T kind="caption" style={styles.chipText}>
                {m.name} {isPrimary ? '(Front)' : isCo ? '(Co-Con)' : ''}
              </T>
            </Pressable>
          );
        })}
      </View>
      <T kind="caption" style={styles.hint}>
        Tap to front • Long-press to toggle co-conscious
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 10 },
  sectionHeader: { letterSpacing: 1.2, color: '#A6B09D', marginBottom: 6, fontSize: 11 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  memberChip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1.5, borderColor: '#435744', backgroundColor: '#223023' },
  chipText: { color: '#EDE3D2', fontSize: 12 },
  hint: { fontSize: 10, color: '#7E8F7A', marginTop: 4 },
  groundingNotice: { backgroundColor: '#382622', borderColor: '#734135', marginBottom: 10, padding: 10 },
  alertRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  alertText: { fontSize: 12, color: '#F1DCD6', flex: 1 },
  dismissBtn: { alignSelf: 'flex-end', marginTop: 4 },
});
