import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useHoney } from '@/src/store';
import { AFFIRMATIONS } from '@/src/content';
import { Button, Card, Icon, layout, Screen, T } from '@/src/components/ui';
import { Scene } from '@/src/components/scene';
import { ProgressPot } from '@/src/components/progress-pot';
import { makeStyles } from '@/src/theme';
import { NourishmentLogModal } from '@/src/components/nourishment-modal';
export default function Home() {
  const { data, today } = useHoney(); const router = useRouter(); const s = useStyles(); const [nourishmentOpen, setNourishmentOpen] = useState(false);
  const index = [...today].reduce((a, c) => a + c.charCodeAt(0), 0) % AFFIRMATIONS.length;
  const last = data.moods[0]; const nest = data.journals.find(j => j.nestNote)?.nestNote;
  return <Screen id="home" title="Your clearing" subtitle="HONEY POT · A little care, every day" right={<Pressable testID="home-support" accessibilityRole="button" accessibilityLabel="Support resources" style={s.support} onPress={() => router.push('/support')}><Icon name="heart" size={19} /></Pressable>}>
    <Scene />
    <View style={layout.row}><Button id="home-journal" title="Write a little" icon="edit-3" onPress={() => router.push('/journal-entry')} style={layout.grow} /><Button id="home-check-in" title="Check in" icon="sun" secondary onPress={() => router.push('/mood-log')} style={layout.grow} /></View>
    <Card style={s.affirmation}><View style={layout.row}><Icon name="sunrise" size={17} /><T id="affirmation-label" kind="caption" style={s.overline}>A LITTLE REMINDER</T></View><T id="daily-affirmation" kind="heading" style={s.quote}>{AFFIRMATIONS[index]}</T><T id="daily-affirmation-secondary" kind="caption">{AFFIRMATIONS[(index + 3) % AFFIRMATIONS.length]}</T><T id="daily-affirmation-tertiary" kind="caption">{AFFIRMATIONS[(index + 6) % AFFIRMATIONS.length]}</T></Card>
    <ProgressPot />
    {last && <Card><View style={layout.between}><T id="last-mood-label" kind="label">Your last check-in</T><T id="last-mood-score" kind="heading">{last.score}/10</T></View><T id="last-mood-date" kind="caption">{new Date(last.createdAt).toLocaleString()}</T>{!!last.note && <T id="last-mood-note">{last.note}</T>}</Card>}
    {data.settings.systemNest && !!nest && <Card><T id="home-nest-title" kind="heading">A note in the nest</T><T id="home-nest-note">{nest}</T></Card>}
    <View style={layout.between}><T id="home-small-steps-title" kind="heading">Small steps, softer days.</T><Icon name="feather" /></View>
    <View style={s.grid}><Button id="home-nourishment" title="Log Nourishment" icon="coffee" secondary onPress={() => setNourishmentOpen(true)} style={s.gridButton} /><Button id="home-activities" title="Complete a task" icon="check-circle" secondary onPress={() => router.push('/(tabs)/exercises')} style={s.gridButton} /><Button id="home-shop" title="Bear Shop" icon="shopping-bag" secondary onPress={() => router.push('/(tabs)/shop')} style={s.gridButton} /><Button id="home-progress" title="My progress" icon="bar-chart-2" secondary onPress={() => router.push('/progress')} style={s.gridButton} /><Button id="home-settings" title="My preferences" icon="sliders" secondary onPress={() => router.push('/(tabs)/settings')} style={s.gridButton} /></View>
    <T id="home-privacy-note" kind="caption" style={s.footer}>Just you, your bear, and a little room to grow. Saved on your device.</T>
    <NourishmentLogModal visible={nourishmentOpen} onClose={() => setNourishmentOpen(false)} />
  </Screen>;
}
const useStyles = makeStyles(c => ({ support: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: c.border, borderRadius: 22 }, affirmation: { backgroundColor: c.brandTertiary, borderColor: c.border }, quote: { fontSize: 23, lineHeight: 33 }, overline: { letterSpacing: 1.3, fontSize: 10 }, grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 }, gridButton: { width: '48%', minHeight: 70, paddingHorizontal: 10 }, footer: { textAlign: 'center' } }));