import { Modal, Platform, View } from 'react-native';
import { makeStyles } from '../theme';
import { Button, Card, T } from './ui';
export function Confirm({ visible, id, title, message, confirm, onConfirm, onCancel, busy = false }: { visible: boolean; id: string; title: string; message: string; confirm: string; onConfirm: () => unknown; onCancel: () => void; busy?: boolean }) {
  const s = useStyles(); return <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}><View testID={`${id}-dialog`} accessibilityViewIsModal style={s.backdrop}><Card style={s.box}><T id={`${id}-title`} kind="heading">{title}</T><T id={`${id}-message`}>{message}</T><Button id={`${id}-confirm`} title={confirm} onPress={onConfirm} loading={busy} /><Button id={`${id}-cancel`} title="Cancel" secondary onPress={onCancel} disabled={busy} /></Card></View></Modal>;
}
const useStyles = makeStyles(c => ({ backdrop: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: c.overlay, ...Platform.select({ web: { position: 'fixed' as any, top: 0, right: 0, bottom: 0, left: 0, zIndex: 10000 }, default: {} }) }, box: { width: '100%', maxWidth: 480, alignSelf: 'center' } }));