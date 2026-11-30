import { useWindowDimensions, View } from 'react-native';
import { Image } from 'expo-image';
import { makeStyles } from '../theme';
import { useHoney } from '../store';
import { SHOP_ITEMS } from '../content';
import { Icon, layout, T } from './ui';
import { StoryArt } from './story-art';
export function Scene({ compact = false, welcome = false, bear }: { compact?: boolean; welcome?: boolean; bear?: string }) {
  const { data } = useHoney(); const s = useStyles(); const item = SHOP_ITEMS.find(i => i.id === data.equipped); const scope = welcome ? 'onboarding' : 'home'; const width = Math.min(useWindowDimensions().width, 724);
  return <View style={s.section}><View testID={`${scope}-bear-stage`} style={[s.stage, { height: width * (compact ? 1.4 : 1.4) }]}><StoryArt kind={welcome ? 'intro' : 'clearing'} scope={scope} previewBear={bear} /></View><View style={s.copy}><T id={`${scope}-bear-greeting`} kind="heading">{welcome ? 'A softer place to land.' : `${data.profile?.name || 'Sage'} is here with you.`}</T><T id={`${scope}-bear-description`} kind="caption">Nothing to prove. Just room to be.</T>{item && !welcome && <View style={layout.row} testID="equipped-charm"><Icon name={item.icon} /><T id="equipped-charm-name" kind="caption">{item.title}</T></View>}</View></View>;
}
export function CabinBanner({ shop = false }: { shop?: boolean }) {
  const s = useStyles(); const width = Math.min(useWindowDimensions().width, 724); return <View style={s.section}>{shop ? <View testID="shop-bear-stage" style={[s.shopStage, { height: width * 1.5 }]}><StoryArt kind="shop" scope="shop" /></View> : <Image source={require('../../assets/storybook/cabin.jpg')} contentFit="cover" style={s.cabinStage} />}<T id={shop ? 'shop-banner-caption' : 'settings-banner-caption'} kind="heading">{shop ? 'Little treasures, earned with care.' : 'Make this little place your own.'}</T></View>;
}
const useStyles = makeStyles(c => ({ section: { gap: 22 }, stage: { height: 450, marginHorizontal: -22, backgroundColor: c.surfaceInverse, overflow: 'hidden' }, intro: { height: 470 }, copy: { gap: 6 }, shopStage: { height: 480, marginHorizontal: -22, backgroundColor: c.surfaceInverse, overflow: 'hidden' }, cabinStage: { height: 130, borderRadius: 16 } }));