import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import FeatherIcon from "@react-native-vector-icons/feather";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Exercise, listExercises } from "@/src/api";
import { usesNativeTabs } from "@/src/navigation";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

export default function ExercisesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomChrome = usesNativeTabs ? insets.bottom : 0;
  const styles = useStyles();
  const { colors } = useTheme();

  const q = useQuery({ queryKey: ["exercises"], queryFn: listExercises });

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Calm</Text>
        <Text style={styles.subtitle}>Small, guided pauses for your day</Text>
      </View>

      {q.isLoading ? (
        <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={q.data ?? []}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ gap: spacing.md, paddingHorizontal: spacing.lg }}
          contentContainerStyle={{
            paddingBottom: bottomChrome + spacing.xxl,
            gap: spacing.md,
          }}
          renderItem={({ item }) => <ExerciseCard item={item} onPress={() => router.push({ pathname: "/exercise/[id]", params: { id: item.id } })} />}
        />
      )}
    </View>
  );
}

function ExerciseCard({ item, onPress }: { item: Exercise; onPress: () => void }) {
  const styles = useStyles();
  return (
    <Pressable
      testID={`exercise-card-${item.id}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: item.color },
        pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
      ]}
    >
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <View style={styles.duration}>
        <FeatherIcon name="clock" size={12} color="#431407" />
        <Text style={styles.durationText}>{Math.round(item.duration_sec / 60)} min</Text>
      </View>
    </Pressable>
  );
}

const useStyles = makeStyles((colors) => ({
  root: { flex: 1, backgroundColor: colors.surface },
  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.md },
  title: { color: colors.onSurface, fontSize: 28, fontWeight: "800" },
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 2 },
  card: {
    flex: 1,
    minHeight: 160,
    borderRadius: radius.lg,
    padding: spacing.lg,
    justifyContent: "space-between",
  },
  category: { color: "#7C2D12", fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase" },
  cardTitle: { color: "#431407", fontSize: 18, fontWeight: "800", marginTop: spacing.sm },
  duration: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.6)",
    alignSelf: "flex-start",
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  durationText: { color: "#431407", fontSize: 12, fontWeight: "700" },
}));
