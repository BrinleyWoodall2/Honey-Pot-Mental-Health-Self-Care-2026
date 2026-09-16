import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import FeatherIcon from "@react-native-vector-icons/feather";
import { useMemo } from "react";
import { FlatList, Pressable, Text, View, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { deleteJournal, JournalEntry, listJournal } from "@/src/api";
import { usesNativeTabs } from "@/src/navigation";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export default function JournalScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomChrome = usesNativeTabs ? insets.bottom : 0;
  const styles = useStyles();
  const { colors } = useTheme();
  const qc = useQueryClient();

  const q = useQuery({ queryKey: ["journal"], queryFn: listJournal });
  const entries = useMemo(() => q.data ?? [], [q.data]);

  const onDelete = (id: string) => {
    deleteJournal(id).then(() => qc.invalidateQueries({ queryKey: ["journal"] }));
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Journal</Text>
        <Text style={styles.subtitle}>Your quiet, private space</Text>
      </View>

      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: spacing.lg,
          paddingBottom: bottomChrome + 120,
          flexGrow: 1,
        }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        ListEmptyComponent={
          <View style={styles.empty} testID="journal-empty">
            <Text style={{ fontSize: 44 }}>📓</Text>
            <Text style={styles.emptyTitle}>Start your first entry</Text>
            <Text style={styles.emptySub}>A few words a day is enough. Tap the honey button below.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <EntryCard entry={item} onDelete={() => onDelete(item.id)} />
        )}
      />

      <Pressable
        testID="journal-fab"
        onPress={() => router.push("/journal-entry")}
        style={[
          styles.fab,
          { bottom: bottomChrome + spacing.lg + 16 },
        ]}
      >
        <FeatherIcon name="plus" size={26} color={colors.onBrandPrimary} />
      </Pressable>
    </View>
  );
}

function EntryCard({ entry, onDelete }: { entry: JournalEntry; onDelete: () => void }) {
  const styles = useStyles();
  const confirm = () => {
    Alert.alert("Delete entry?", "This can't be undone.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: onDelete },
    ]);
  };
  return (
    <View style={styles.card} testID={`journal-card-${entry.id}`}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={styles.cardDate}>{formatDate(entry.created_at)}</Text>
        <Pressable onPress={confirm} testID={`journal-delete-${entry.id}`} hitSlop={8}>
          <FeatherIcon name="trash-2" size={16} color="#B45309" />
        </Pressable>
      </View>
      <Text style={styles.cardTitle} numberOfLines={1}>
        {entry.title || "Untitled"}
      </Text>
      <Text style={styles.cardBody} numberOfLines={3}>
        {entry.body}
      </Text>
      {entry.tags.length > 0 ? (
        <View style={styles.tagsRow}>
          {entry.tags.slice(0, 4).map((t) => (
            <View key={t} style={styles.tag}>
              <Text style={styles.tagText}>#{t}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  root: { flex: 1, backgroundColor: colors.surface },
  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.md },
  title: { color: colors.onSurface, fontSize: 28, fontWeight: "800" },
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 2 },
  empty: {
    alignItems: "center",
    paddingTop: 80,
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  emptyTitle: { color: colors.onSurface, fontSize: 18, fontWeight: "700" },
  emptySub: { color: colors.muted, textAlign: "center", fontSize: 14 },
  card: {
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardDate: { color: colors.muted, fontSize: 12, fontWeight: "600" },
  cardTitle: {
    color: colors.onSurfaceSecondary,
    fontSize: 18,
    fontWeight: "700",
    marginTop: spacing.sm,
  },
  cardBody: { color: colors.onSurfaceSecondary, fontSize: 14, marginTop: 4, lineHeight: 20 },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.md },
  tag: {
    backgroundColor: colors.brandTertiary,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  tagText: { color: colors.onBrandTertiary, fontSize: 12, fontWeight: "600" },
  fab: {
    position: "absolute",
    right: spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.brandPrimary,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
}));
