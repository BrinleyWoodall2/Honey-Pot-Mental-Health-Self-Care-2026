import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { EXERCISES } from '@/src/content';
import { useHoney } from '@/src/store';
import { Button, Card, Icon, layout, Screen, T } from '@/src/components/ui';
import { makeStyles } from '@/src/theme';
export default function ExercisePlayer() {
  const { id } = useLocalSearchParams<{ id: string }>(); const ex = EXERCISES.find(e => e.id === id); const { complete, data } = useHoney(); const s = useStyles();
  const [elapsed, setElapsed] = useState(0); const [running, setRunning] = useState(false); const [started, setStarted] = useState(false); const [reduced, setReduced] = useState(false);
  const accumulated = useRef(0); const startedAt = useRef(0); const awarded = useRef(false); const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => { void AccessibilityInfo.isReduceMotionEnabled().then(setReduced); const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced); return () => sub.remove(); }, []);
  const duration = ex?.duration_sec ?? 0; const completed = elapsed >= duration && duration > 0;
  useEffect(() => { if (!running || !ex) return; const timer = setInterval(() => { const total = Math.min(duration, accumulated.current + (Date.now() - startedAt.current) / 1000); setElapsed(total); if (total >= duration) { accumulated.current = duration; setRunning(false); } }, 200); return () => clearInterval(timer); }, [running, ex, duration]);
  useEffect(() => { if (completed && ex && !awarded.current) { awarded.current = true; void complete(`Guided: ${ex.title}`).catch(() => { awarded.current = false; }); } }, [completed, ex, complete]);
  const cycle = ex?.steps.reduce((sum, step) => sum + step.seconds, 0) || 1;
  let within = ex?.repeat ? elapsed % cycle : elapsed; let phase = ex?.steps[0];
  for (const step of ex?.steps || []) { phase = step; if (within < step.seconds) break; within -= step.seconds; }
  const label = phase?.label || '';
  useEffect(() => { if (!running || reduced) { scale.setValue(1); return; } const animation = Animated.timing(scale, { toValue: label === 'Inhale' ? 1.12 : label === 'Exhale' ? 0.95 : 1, duration: Math.max(300, (phase?.seconds || 1) * 1000), useNativeDriver: true }); animation.start(); return () => animation.stop(); }, [label, running, phase?.seconds, reduced, scale]);
  if (!ex) return <Screen id="exercise" title="Practice not found" back><T id="exercise-not-found">Choose a practice from Self-care.</T></Screen>;
  const start = () => { if (completed) { accumulated.current = 0; setElapsed(0); } startedAt.current = Date.now(); setStarted(true); setRunning(true); };
  const pause = () => { accumulated.current = Math.min(duration, accumulated.current + (Date.now() - startedAt.current) / 1000); setElapsed(accumulated.current); setRunning(false); };
  const reset = () => { setRunning(false); setStarted(false); accumulated.current = 0; setElapsed(0); };
  return <Screen id="exercise" title={ex.title} subtitle="A guided pause" back><T id="exercise-description">{ex.description}</T><View style={s.ringWrap}><Animated.View style={[s.ring, { transform: [{ scale }] }]}><Icon name={completed ? 'check' : 'wind'} size={28} /><T id="exercise-step-label" kind="heading" style={s.center}>{completed ? 'A pause, well taken.' : running || started ? label : 'Settle in'}</T><T id="exercise-countdown" kind="title">{completed ? 'Complete' : running ? `${Math.max(1, Math.ceil((phase?.seconds || 0) - within))}s` : `${Math.ceil((duration - elapsed) / 60)} min`}</T></Animated.View></View><T id="exercise-total-remaining" kind="caption" style={s.center}>{completed ? (data.settings.gentle ? 'Thank you for taking this moment.' : '10 XP for this practice, once per day.') : `${Math.floor(elapsed)} of ${duration} seconds · You can pause or stop anytime.`}</T><View style={layout.gap}>{running ? <Button id="exercise-pause" title="Pause" icon="pause" onPress={pause} /> : <Button id={completed ? 'exercise-again' : started ? 'exercise-resume' : 'exercise-start'} title={completed ? 'Practice again' : started ? 'Continue' : 'Begin'} icon={completed ? 'rotate-ccw' : 'play'} onPress={start} />}{started && !completed && <Button id="exercise-stop" title="Stop and reset" secondary onPress={reset} />}</View><Card><T id="exercise-comfort-note" kind="caption">Discomfort is a reason to adjust or stop, not something to push through. A natural breath is enough.</T></Card></Screen>;
}
const useStyles = makeStyles(c => ({ ringWrap: { minHeight: 300, alignItems: 'center', justifyContent: 'center', paddingVertical: 30 }, ring: { width: 250, height: 250, borderRadius: 125, borderWidth: 2, borderColor: c.brandSecondary, backgroundColor: c.brandTertiary, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 20 }, center: { textAlign: 'center' } }));