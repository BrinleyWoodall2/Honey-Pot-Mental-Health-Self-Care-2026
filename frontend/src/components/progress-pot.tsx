import { View } from 'react-native';
import { useHoney, streak } from '../store';
import { makeStyles } from '../theme';
import { Card, Icon, layout, T } from './ui';
export function ProgressPot() {
  const { data } = useHoney(); const s = useStyles();
  if (data.settings.gentle) return <Card><View style={layout.row}><Icon name="heart" /><T id="gentle-progress">You showed up for yourself. That’s enough.</T></View></Card>;
  return <Card><View style={layout.between}><View style={layout.row}><View style={s.pot}><View style={[s.honey, { height: `${Math.max(8, data.xp % 100)}%` }]} /><Icon name="droplet" size={24} /></View><View><T id="xp-balance" kind="label">{data.xp} XP collected</T><T id="pot-next-drop" kind="caption">{100 - data.xp % 100} XP to the next Honey Drop</T></View></View></View><View testID="xp-progress-bar" accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: data.xp % 100 }} style={s.track}><View style={[s.fill, { width: `${data.xp % 100}%` }]} /></View><View style={layout.between}><View style={layout.row}><Icon name="droplet" size={15} /><T id="honey-balance" kind="caption">{data.honey} Honey Drops</T></View><T id="streak-count" kind="caption">{streak(data.activityDays)} day rhythm</T></View></Card>;
}
const useStyles = makeStyles(c => ({ pot: { width: 48, height: 49, borderWidth: 2, borderColor: c.borderStrong, borderRadius: 17, overflow: 'hidden', justifyContent: 'center', alignItems: 'center', backgroundColor: c.brandTertiary }, honey: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: c.brand }, track: { height: 5, backgroundColor: c.divider, borderRadius: 5, overflow: 'hidden' }, fill: { height: 5, backgroundColor: c.brand, borderRadius: 5 } }));