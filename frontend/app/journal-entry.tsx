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

import { createJournal } from "@/src/api";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

const TAG_SUGGESTIONS = ["grateful", "anxious", "tired", "hopeful", "reflection"];

export default function JournalEntry() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();
  const qc = useQueryClient();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const toggleTag = (t: string) => {
    Haptics.selectionAsync();
    setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  };

  const mut = useMutation({
    mutationFn: () => createJournal({ title, body, tags }),
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      qc.invalidateQueries({ queryKey: ["journal"] });
      router.back();
    },
  });

  const canSave = body.trim().length > 0 && !mut.isPending;

  return (
    <KeyboardAvoidingView
      style={[styles.root, { paddingTop: insets.top }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <Pressable testID="journal-close" onPress={() => router.back()} hitSlop={8}>
          <FeatherIcon name="x" size={24} color={colors.onSurface} />
        </Pressable>
        <Text style={styles.title}>New entry</Text>
        <Pressable
          testID="journal-save"
          onPress={() => mut.mutate()}
          disabled={!canSave}
          hitSlop={8}
        >
          <Text style={[styles.saveText, !canSave && { opacity: 0.4 }]}>Save</Text>
        </Pressable>
      </View>

      <TextInput
        testID="journal-title"
        value={title}
        onChangeText={setTitle}
        placeholder="Title (optional)"
        placeholderTextColor={colors.muted}
        style={styles.titleInput}
        maxLength={120}
      />
      <TextInput
        testID="journal-body"
        value={body}
        onChangeText={setBody}
        placeholder="Pour it out, drop by drop…"
        placeholderTextColor={colors.muted}
        style={styles.bodyInput}
        multiline
        maxLength={5000}
      />

      <Text style={styles.sectionLabel}>Tags</Text>
      <View style={styles.tagRow}>
        {TAG_SUGGESTIONS.map((t) => {
          const on = tags.includes(t);
          return (
            <Pressable
              key={t}
              testID={`tag-${t}`}
              onPress={() => toggleTag(t)}
              style={[styles.tag, on && styles.tagOn]}
            >
              <Text style={[styles.tagText, on && { color: colors.onBrandPrimary }]}>#{t}</Text>
            </Pressable>
          );
        })}
      </View>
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
  saveText: { color: colors.brandPrimary, fontSize: 16, fontWeight: "700" },
  titleInput: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.onSurface,
    paddingVertical: spacing.sm,
  },
  bodyInput: {
    flex: 1,
    color: colors.onSurface,
    fontSize: 16,
    lineHeight: 24,
    textAlignVertical: "top",
    paddingVertical: spacing.md,
    minHeight: 200,
  },
  sectionLabel: {
    color: colors.onSurface,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginBottom: spacing.lg },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.brandTertiary,
  },
  tagOn: { backgroundColor: colors.brandPrimary },
  tagText: { color: colors.onBrandTertiary, fontSize: 13, fontWeight: "700" },
}));
