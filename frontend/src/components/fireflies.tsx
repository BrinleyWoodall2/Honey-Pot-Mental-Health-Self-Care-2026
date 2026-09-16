import { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { makeStyles } from '../theme';
const spots = [[0.09,0.24],[0.26,0.14],[0.72,0.2],[0.9,0.36],[0.12,0.67],[0.83,0.73],[0.34,0.45],[0.67,0.39],[0.19,0.83],[0.77,0.88]];
function Firefly({ x, y, index }: { x: number; y: number; index: number }) {
  const s = useStyles(); const value = useRef(new Animated.Value(0)).current;
  useEffect(() => { const animation = Animated.loop(Animated.sequence([Animated.delay(index * 140), Animated.timing(value, { toValue: 1, duration: 2200 + index * 95, useNativeDriver: true }), Animated.timing(value, { toValue: 0, duration: 2300 + index * 70, useNativeDriver: true })])); animation.start(); return () => animation.stop(); }, [index, value]);
  return <Animated.View style={[s.glow, { left: `${x * 100}%`, top: `${y * 100}%`, opacity: value.interpolate({ inputRange: [0,0.45,1], outputRange: [0.05,0.65,0.12] }), transform: [{ translateY: value.interpolate({ inputRange: [0,1], outputRange: [8,-13] }) }, { translateX: value.interpolate({ inputRange: [0,1], outputRange: [-3,8] }) }] }]}><View style={s.dot} /></Animated.View>;
}
export function Fireflies({ scope }: { scope: string }) { const s = useStyles(); return <View testID={`night-fireflies-${scope}`} pointerEvents="none" style={s.layer}>{spots.map(([x,y], i) => <Firefly key={i} x={x} y={y} index={i} />)}</View>; }
const useStyles = makeStyles(c => ({ layer: { position: 'absolute', top: 0, bottom: 0, right: 0, left: 0 }, glow: { position: 'absolute', width: 13, height: 13, borderRadius: 7, alignItems: 'center', justifyContent: 'center', backgroundColor: c.fireflyHalo }, dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: c.fireflyLight, shadowColor: c.fireflyLight, shadowOpacity: 0.9, shadowRadius: 8, shadowOffset: { width: 0, height: 0 } } }));