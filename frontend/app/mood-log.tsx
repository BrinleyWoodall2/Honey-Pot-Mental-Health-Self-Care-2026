import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import FeatherIcon from "@react-native-vector-icons/feather";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { createMood } from "@/src/api";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

const MOODS = [
  { key: "😢", label: "Awful", score: 1 },
  { key: "😕", label: "Low", score: 2 },
  { key: "😐", label: "Okay", score: 3 },
  { key: "🙂", label: "Good", score: 4 },
  { key: "😄", label: "Great", score: 5 },
];

export default function MoodLog() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();
  const qc = useQueryClient();

  const [selected, setSelected] = useState<number | null>(null);
  const [note, setNote] = useState("");

  const mut = useMutation({
    mutationFn: (payload: { mood: string; score: number; note?: string }) => createMood(payload),
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      qc.invalidateQueries({ queryKey: ["moods"] });
      qc.invalidateQueries({ queryKey: ["mood-streak"] });
      router.back();
    },
  });

  const save = () => {
    if (selected === null) return;
    const m = MOODS[selected];
    mut.mutate({ mood: m.key, score: m.score, note });
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, { paddingTop: insets.top }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <Pressable testID="mood-close" onPress={() => router.back()} hitSlop={8}>
          <FeatherIcon name="x" size={24} color={colors.onSurface} />
        </Pressable>
        <Text style={styles.title}>How are you feeling?</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.helper}>Pick the one that fits closest right now.</Text>

      <View style={styles.moodsRow}>
        {MOODS.map((m, i) => {
          const isSel = i === selected;
          return (
            <Pressable
              key={m.key}
              testID={`mood-option-${m.score}`}
              onPress={() => {
                Haptics.selectionAsync();
                setSelected(i);
              }}
              style={[styles.moodBtn, isSel && styles.moodBtnSel]}
            >
              <Text style={{ fontSize: 36 }}>{m.key}</Text>
              <Text style={[styles.moodLabel, isSel && { color: colors.onBrandPrimary }]}>
                {m.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.sectionLabel}>Add a note (optional)</Text>
      <TextInput
        testID="mood-note"
        value={note}
        onChangeText={setNote}
        multiline
        placeholder="What's on your mind?"
        placeholderTextColor={colors.muted}
        style={styles.textArea}
        maxLength={400}
      />

      <View style={{ flex: 1 }} />

      <Pressable
        testID="mood-save"
        onPress={save}
        disabled={selected === null || mut.isPending}
        style={({ pressed }) => [
          styles.saveBtn,
          { marginBottom: insets.bottom + spacing.lg },
          (selected === null || mut.isPending) && { opacity: 0.5 },
          pressed && { opacity: 0.85 },
        ]}
      >
        <Text style={styles.saveText}>{mut.isPending ? "Saving…" : "Save mood"}</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const useStyles = makeStyles((colors) => ({
  root: { flex: 1, backgroundColor: colors.surface, paddingHorizontal: spacing.lg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  title: { color: colors.onSurface, fontSize: 18, fontWeight: "700" },
  helper: { color: colors.muted, marginBottom: spacing.lg, fontSize: 14 },
  moodsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  moodBtn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 4,
  },
  moodBtnSel: {
    backgroundColor: colors.brandPrimary,
    borderColor: colors.brandPrimary,
  },
  moodLabel: { color: colors.onSurfaceSecondary, fontSize: 11, fontWeight: "700" },
  sectionLabel: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    color: colors.onSurface,
    fontSize: 14,
    fontWeight: "700",
  },
  textArea: {
    minHeight: 120,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceTertiary,
    color: colors.onSurface,
    fontSize: 15,
    textAlignVertical: "top",
  },
  saveBtn: {
    backgroundColor: colors.brandPrimary,
    paddingVertical: spacing.lg,
    borderRadius: radius.pill,
    alignItems: "center",
  },
  saveText: { color: colors.onBrandPrimary, fontSize: 16, fontWeight: "700" },
}));
