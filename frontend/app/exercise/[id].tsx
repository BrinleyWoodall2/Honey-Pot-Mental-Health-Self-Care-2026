import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import FeatherIcon from "@react-native-vector-icons/feather";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getExercise } from "@/src/api";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function ExercisePlayer() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();

  const q = useQuery({ queryKey: ["exercise", id], queryFn: () => getExercise(String(id)) });
  const ex = q.data;

  const [running, setRunning] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [elapsed, setElapsed] = useState(0); // seconds within current step
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  useEffect(() => {
    if (!running || !ex) return;
    timerRef.current = setInterval(() => {
      setElapsed((prev) => {
        const step = ex.steps[stepIdx];
        if (prev + 1 >= step.seconds) {
          if (stepIdx + 1 >= ex.steps.length) {
            // Done
            if (timerRef.current) clearInterval(timerRef.current);
            setRunning(false);
            setCompleted(true);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            return 0;
          }
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          setStepIdx((s) => s + 1);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [running, stepIdx, ex]);

  if (!ex) {
    return (
      <View style={[styles.root, { paddingTop: insets.top }]} testID="exercise-loading">
        <Text style={{ color: colors.onSurface, textAlign: "center", marginTop: 60 }}>
          Loading…
        </Text>
      </View>
    );
  }

  const step = ex.steps[stepIdx];
  const progress = step ? elapsed / step.seconds : 0;

  const start = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setStepIdx(0);
    setElapsed(0);
    setCompleted(false);
    setRunning(true);
  };
  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setElapsed(0);
    setStepIdx(0);
  };

  return (
    <LinearGradient
      colors={[ex.color, colors.surface]}
      style={[styles.root, { paddingTop: insets.top }]}
    >
      <View style={styles.header}>
        <Pressable testID="exercise-close" onPress={() => router.back()} hitSlop={8}>
          <FeatherIcon name="x" size={26} color={colors.onSurface} />
        </Pressable>
        <Text style={styles.title}>{ex.title}</Text>
        <View style={{ width: 26 }} />
      </View>

      <Text style={styles.desc}>{ex.description}</Text>

      <View style={styles.center}>
        <View style={styles.ring}>
          <View
            style={[
              styles.ringInner,
              { width: 220 + progress * 40, height: 220 + progress * 40 },
            ]}
          />
          <View style={styles.ringCore}>
            <Text style={styles.stepLabel} testID="exercise-step-label">
              {completed ? "Complete" : running ? step.label : "Ready"}
            </Text>
            {running && !completed ? (
              <Text style={styles.counter}>{step.seconds - elapsed}s</Text>
            ) : completed ? (
              <Text style={{ fontSize: 44 }}>🍯</Text>
            ) : (
              <Text style={styles.counter}>{Math.round(ex.duration_sec / 60)} min</Text>
            )}
          </View>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.lg }]}>
        {!running && !completed ? (
          <Pressable testID="exercise-start" onPress={start} style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Begin</Text>
          </Pressable>
        ) : running ? (
          <Pressable testID="exercise-stop" onPress={stop} style={[styles.primaryBtn, { backgroundColor: colors.surfaceInverse }]}>
            <Text style={[styles.primaryBtnText, { color: colors.onSurfaceInverse }]}>Stop</Text>
          </Pressable>
        ) : (
          <Pressable testID="exercise-again" onPress={start} style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Again</Text>
          </Pressable>
        )}
      </View>
    </LinearGradient>
  );
}

const useStyles = makeStyles((colors) => ({
  root: { flex: 1, paddingHorizontal: spacing.lg },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.md,
  },
  title: { color: colors.onSurface, fontSize: 18, fontWeight: "800" },
  desc: {
    color: colors.onSurface,
    fontSize: 15,
    textAlign: "center",
    marginTop: spacing.md,
    opacity: 0.8,
    paddingHorizontal: spacing.lg,
    lineHeight: 22,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  ring: {
    width: 280,
    height: 280,
    alignItems: "center",
    justifyContent: "center",
  },
  ringInner: {
    position: "absolute",
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  ringCore: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: colors.brandPrimary,
    gap: spacing.sm,
  },
  stepLabel: { color: colors.onSurfaceSecondary, fontSize: 16, fontWeight: "700", textAlign: "center", paddingHorizontal: spacing.md },
  counter: { color: colors.brandPrimary, fontSize: 44, fontWeight: "800" },
  footer: { paddingTop: spacing.md },
  primaryBtn: {
    backgroundColor: colors.brandPrimary,
    paddingVertical: spacing.lg,
    borderRadius: radius.pill,
    alignItems: "center",
  },
  primaryBtnText: { color: colors.onBrandPrimary, fontWeight: "700", fontSize: 16 },
}));
