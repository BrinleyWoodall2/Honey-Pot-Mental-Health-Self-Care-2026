import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, LayoutChangeEvent, View } from 'react-native';
import { Image } from 'expo-image';
import { useHoney } from '../store';
import { makeStyles, useTheme } from '../theme';
import { Fireflies } from './fireflies';

export type ArtKind = 'clearing' | 'intro' | 'night' | 'shop' | 'journal' | 'cabin';

const backgrounds = { clearing: require('../../assets/storybook/clearing-background.jpg'), intro: require('../../assets/storybook/intro-background.jpg'), night: require('../../assets/storybook/night-background.jpg'), shop: require('../../assets/storybook/shop-background.jpg'), journal: require('../../assets/storybook/journal-background.jpg'), cabin: require('../../assets/storybook/shop-background.jpg') };
const bears = {
  clearing: { Zen: require('../../assets/storybook/clearing-zen.png'), Sage: require('../../assets/storybook/clearing-sage.png'), Sun: require('../../assets/storybook/clearing-sun.png') },
  intro: { Zen: require('../../assets/storybook/intro-zen.png'), Sage: require('../../assets/storybook/intro-sage.png'), Sun: require('../../assets/storybook/intro-sun.png') },
  night: { Zen: require('../../assets/storybook/night-zen.png'), Sage: require('../../assets/storybook/night-sage.png'), Sun: require('../../assets/storybook/night-sun.png') },
  shop: { Zen: require('../../assets/storybook/shop-zen.png'), Sage: require('../../assets/storybook/shop-sage.png'), Sun: require('../../assets/storybook/shop-sun.png') },
};
const rects = { clearing: [279,468,281,371], intro: [133,541,273,346], night: [195,711,393,234], shop: [285,732,240,277] };
const flatBears = {
  clearing: { Zen: require('../../assets/storybook/clearing-zen-flat.jpg'), Sage: require('../../assets/storybook/clearing-sage-flat.jpg'), Sun: require('../../assets/storybook/clearing-sun-flat.jpg') },
  intro: { Zen: require('../../assets/storybook/intro-zen-flat.jpg'), Sage: require('../../assets/storybook/intro-sage-flat.jpg'), Sun: require('../../assets/storybook/intro-sun-flat.jpg') },
  night: { Zen: require('../../assets/storybook/night-zen-flat.jpg'), Sage: require('../../assets/storybook/night-sage-flat.jpg'), Sun: require('../../assets/storybook/night-sun-flat.jpg') },
  shop: { Zen: require('../../assets/storybook/shop-zen-flat.jpg'), Sage: require('../../assets/storybook/shop-sage-flat.jpg'), Sun: require('../../assets/storybook/shop-sun-flat.jpg') },
};

export const bearKey = (name?: string): 'Zen' | 'Sage' | 'Sun' => name === 'Sage' || name === 'Rocky' ? 'Sage' : name === 'Sun' || name === 'Bolt' ? 'Sun' : 'Zen';

export function BearPortrait({ name, size = 65 }: { name: string; size?: number }) { return <Image testID={`bear-portrait-${name.toLowerCase()}`} source={bears.clearing[bearKey(name)]} contentFit="contain" style={{ width: size, height: size * 1.2 }} accessibilityLabel={`${name} ${name === 'Zen' ? 'black' : name === 'Sage' ? 'brown' : 'sandy'} bear`} />; }

export function StoryArt({ kind, previewBear, scope }: { kind: ArtKind; previewBear?: string; scope: string }) {
  const { data } = useHoney(); const { scheme } = useTheme(); const s = useStyles(); const [size, setSize] = useState({ width: 390, height: 844 }); const [reduced, setReduced] = useState(true); const motion = useRef(new Animated.Value(0)).current;
  const scene = kind === 'clearing' && scheme === 'dark' ? 'night' : kind;
  const pose = scene === 'cabin' ? 'shop' : scene === 'journal' ? null : scene;
  const selected = bearKey(previewBear || data?.profile?.bear); const key = `${scene}-${selected}`;
  const [loadedSprite, setLoadedSprite] = useState(''); const [loadedBase, setLoadedBase] = useState(''); const ready = loadedSprite === key && loadedBase === scene;

  useEffect(() => { void AccessibilityInfo.isReduceMotionEnabled().then(setReduced); const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced); return () => sub.remove(); }, []);

  useEffect(() => {
    if (reduced) { motion.setValue(0); return; }
    // Smooth 3.5s breathing loop
    const animation = Animated.loop(Animated.sequence([
      Animated.timing(motion, { toValue: 1, duration: 3500, useNativeDriver: true }),
      Animated.timing(motion, { toValue: 0, duration: 3500, useNativeDriver: true })
    ]));
    animation.start();
    return () => animation.stop();
  }, [reduced, motion]);

  const ratio = Math.max(size.width / 720, size.height / 1280); const width = 720 * ratio; const height = 1280 * ratio;
  const onLayout = (e: LayoutChangeEvent) => setSize(e.nativeEvent.layout);

  return (
    <View testID={`artwork-${scope}`} pointerEvents="none" style={s.root} onLayout={onLayout}>
      {scene === 'journal' ? <Image source={backgrounds.journal} style={s.fill} contentFit="fill" /> : (
        <View style={{ position: 'absolute', width, height, left: (size.width - width) / 2, top: 0 }}>
          <Image key={scene} source={backgrounds[scene]} style={s.fill} contentFit="fill" onLoad={() => setLoadedBase(scene)} />
          {pose && !ready && <Image source={flatBears[pose][selected]} style={s.fill} contentFit="fill" />}
          {pose && (
            <Animated.View
              testID={ready ? `bear-layer-ready-${scope}-${scene}` : `bear-layer-loading-${scope}-${scene}`}
              style={{
                opacity: ready ? 1 : 0, position: 'absolute', left: rects[pose][0] * ratio, top: rects[pose][1] * ratio, width: rects[pose][2] * ratio, height: rects[pose][3] * ratio,
                transform: [
                  { translateY: motion.interpolate({ inputRange: [0,1], outputRange: [0,-2] }) },
                  // Scale Y 1.00 to 1.03 for the breathing pulse
                  { scaleY: motion.interpolate({ inputRange: [0,1], outputRange: [1, 1.03] }) },
                  { scaleX: motion.interpolate({ inputRange: [0,1], outputRange: [1, 1.01] }) }
                ]
              }}>
              <Image key={key} testID={`selected-bear-${scope}-${selected.toLowerCase()}`} source={bears[pose][selected]} style={s.fill} contentFit="contain" onLoad={() => setLoadedSprite(key)} />
            </Animated.View>
          )}
          {scene === 'night' && !reduced && <Fireflies scope={scope} />}
        </View>
      )}
    </View>
  );
}

const useStyles = makeStyles(c => ({ root: { position: 'absolute', top: 0, left: 0, bottom: 0, right: 0, overflow: 'hidden', backgroundColor: c.surface }, fill: { position: 'absolute', width: '100%', height: '100%' } }));
