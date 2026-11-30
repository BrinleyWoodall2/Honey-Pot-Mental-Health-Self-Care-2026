import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path } from 'react-native-svg';

import { Bear } from '@/constants/content';
import { colors } from '@/constants/theme';

export type BearMood = 'idle' | 'happy' | 'tired' | 'thinking' | 'celebrate';

interface Props {
  bear: Bear;
  size?: number;
  mood?: BearMood;
}

export function BearAvatar({ bear, size = 120, mood = 'idle' }: Props) {
  const u = size / 100;

  const eyes = useMemo(() => {
    if (mood === 'happy' || mood === 'celebrate') {
      return (
        <G>
          <Path d="M32 46 q4 -6 8 0" stroke={colors.ink} strokeWidth={3 * u} fill="none" strokeLinecap="round" />
          <Path d="M60 46 q4 -6 8 0" stroke={colors.ink} strokeWidth={3 * u} fill="none" strokeLinecap="round" />
        </G>
      );
    }
    if (mood === 'tired') {
      return (
        <G>
          <Path d="M31 47 q5 4 10 0" stroke={colors.ink} strokeWidth={3 * u} fill="none" strokeLinecap="round" />
          <Path d="M59 47 q5 4 10 0" stroke={colors.ink} strokeWidth={3 * u} fill="none" strokeLinecap="round" />
        </G>
      );
    }
    if (mood === 'thinking') {
      return (
        <G>
          <Circle cx={36} cy={46} r={3.4 * u} fill={colors.ink} />
          <Circle cx={64} cy={46} r={3.4 * u} fill={colors.ink} />
          <Path d="M42 56 q8 -5 16 0" stroke={colors.ink} strokeWidth={2.4 * u} fill="none" strokeLinecap="round" />
        </G>
      );
    }
    return (
      <G>
        <Circle cx={36} cy={46} r={3.6 * u} fill={colors.ink} />
        <Circle cx={64} cy={46} r={3.6 * u} fill={colors.ink} />
      </G>
    );
  }, [mood, u]);

  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Circle cx={50} cy={50} r={48} fill={bear.accent} opacity={0.25} />
        <Circle cx={24} cy={22} r={13} fill={bear.fur} />
        <Circle cx={24} cy={22} r={7} fill={bear.muzzle} />
        <Circle cx={76} cy={22} r={13} fill={bear.fur} />
        <Circle cx={76} cy={22} r={7} fill={bear.muzzle} />
        <Ellipse cx={50} cy={56} rx={34} ry={31} fill={bear.fur} />
        <Ellipse cx={50} cy={68} rx={19} ry={14} fill={bear.muzzle} />
        {eyes}
        <Ellipse cx={50} cy={61} rx={4.6 * u} ry={3.4 * u} fill={colors.ink} />
        {mood === 'happy' || mood === 'celebrate' ? (
          <Path d="M42 68 q8 8 16 0" stroke={colors.ink} strokeWidth={2.6 * u} fill="none" strokeLinecap="round" />
        ) : mood === 'tired' ? (
          <Path d="M43 69 q7 -4 14 0" stroke={colors.ink} strokeWidth={2.6 * u} fill="none" strokeLinecap="round" />
        ) : (
          <Path d="M44 68 q6 4 12 0" stroke={colors.ink} strokeWidth={2.6 * u} fill="none" strokeLinecap="round" />
        )}
        <Ellipse cx={28} cy={62} rx={5} ry={3.2} fill={colors.berry} opacity={0.45} />
        <Ellipse cx={72} cy={62} rx={5} ry={3.2} fill={colors.berry} opacity={0.45} />
        {mood === 'celebrate' && (
          <G>
            <Path d="M12 16 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1z" fill={colors.honey} />
            <Path d="M86 30 l2.4 5 5.2 .8 -4 3.4 .8 5.2 -4.4 -2.6 -4.4 2.6 .8 -5.2 -4 -3.4 5.2 -.8z" fill={colors.honey} />
          </G>
        )}
      </Svg>
    </View>
  );
}

interface PotProps {
  progress: number;
  size?: number;
  label?: string;
}

export function HoneyPot({ progress, size = 140, label }: PotProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const top = 34;
  const bodyBottom = 86;
  const fillTop = bodyBottom - (bodyBottom - top) * clamped;

  return (
    <View style={{ width: size, height: size * 0.95, alignItems: 'center' }}>
      <Svg width={size} height={size * 0.95} viewBox="0 0 100 95">
        <Path
          d="M22 34 q28 -8 56 0 l-5 46 q-1 8 -9 8 H36 q-8 0 -9 -8z"
          fill={colors.honeyPale}
          stroke={colors.honeyDeep}
          strokeWidth={2.4}
        />
        <Defs>
          <ClipPath id="potClip">
            <Path d="M22 34 q28 -8 56 0 l-5 46 q-1 8 -9 8 H36 q-8 0 -9 -8z" />
          </ClipPath>
        </Defs>
        <G clipPath="url(#potClip)">
          <Path d={`M15 ${fillTop} H85 V95 H15 Z`} fill={colors.honey} opacity={0.95} />
          <Path
            d={`M15 ${fillTop} q12 -6 24 0 t26 0 t20 0 V${fillTop + 8} H15 Z`}
            fill={colors.honeyDeep}
            opacity={0.55}
          />
        </G>
        <Path
          d="M22 34 q28 -8 56 0 l-5 46 q-1 8 -9 8 H36 q-8 0 -9 -8z"
          fill="none"
          stroke={colors.honeyDeep}
          strokeWidth={2.4}
        />
        <Ellipse cx={50} cy={34} rx={28} ry={7} fill={colors.honeyPale} stroke={colors.honeyDeep} strokeWidth={2.4} />
        <Path d="M50 30 q16 -14 30 -2" stroke={colors.honeyDeep} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </Svg>
      {label ? <Text style={styles.potLabel}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  potLabel: {
    marginTop: -6,
    fontSize: 12,
    fontWeight: '700',
    color: colors.inkSoft,
  },
});
