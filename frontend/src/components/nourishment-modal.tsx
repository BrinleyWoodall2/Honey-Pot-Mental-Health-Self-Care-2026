import { useState } from 'react';
import { Modal, Platform, ScrollView, View } from 'react-native';
import { useHoney, uid } from '../store';
import type { NourishmentEntryType } from '../types';
import { NOURISHMENT_TYPES } from '../content';
import { makeStyles } from '../theme';
import { Button, Card, Chip, Field, Icon, layout, T } from './ui';

export function NourishmentLogModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { logNourishment, busy } = useHoney();
  const s = useStyles();
  const [entryType, setEntryType] = useState<NourishmentEntryType>('meal');
  const [notes, setNotes] = useState('');
  const [rating, setRating] = useState<number | null>(null);

  const close = () => { setEntryType('meal'); setNotes(''); setRating(null); onClose(); };
  const save = async () => {
    await logNourishment({ id: uid(), timestamp: new Date().toISOString(), entryType, notes: notes.trim() || undefined, moodOrEnergyAfter: rating ?? undefined });
    close();
  };

  return <Modal visible={visible} transparent animationType="fade" onRequestClose={close}><View testID="nourishment-modal" accessibilityViewIsModal style={s.backdrop}><ScrollView style={s.scroll} contentContainerStyle={s.box} keyboardShouldPersistTaps="handled"><Card><View style={layout.row}><Icon name="coffee" size={24} /><View style={layout.grow}><T id="nourishment-title" kind="heading">Log nourishment</T></View></View><T id="nourishment-note" kind="caption">A simple note of what you ate or drank, and how you felt afterwards. No calories, no macros, no targets — just your own record.</T></Card><Card><T id="nourishment-type-label" kind="label">What was it?</T><View style={layout.wrap}>{NOURISHMENT_TYPES.map(type => <Chip key={type.id} id={`nourishment-type-${type.id}`} label={type.label} selected={entryType === type.id} onPress={() => setEntryType(type.id)} />)}</View><Field id="nourishment-notes" label="A note (optional)" placeholder="Anything you want to remember…" value={notes} onChangeText={setNotes} multiline maxLength={500} /><T id="nourishment-rating-label" kind="label">Mood or energy afterwards (optional)</T><View style={layout.wrap}>{Array.from({ length: 10 }, (_, i) => i + 1).map(n => <Chip key={n} id={`nourishment-rating-${n}`} label={String(n)} selected={rating === n} onPress={() => setRating(rating === n ? null : n)} />)}</View><T id="nourishment-rating-caption" kind="caption">1 is very low, 10 is very good. Leave it empty if you don’t want to rate it.</T></Card><View style={layout.row}><Button id="nourishment-save" title="Save this entry" icon="check" loading={busy} style={layout.grow} onPress={save} /><Button id="nourishment-cancel" title="Close" secondary onPress={close} /></View></ScrollView></View></Modal>;
}

const useStyles = makeStyles(c => ({ backdrop: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: c.overlay, ...Platform.select({ web: { position: 'fixed' as any, top: 0, right: 0, bottom: 0, left: 0, zIndex: 10000 }, default: {} }) }, scroll: { width: '100%', maxWidth: 480, alignSelf: 'center' }, box: { gap: 14, paddingBottom: 24 } }));
