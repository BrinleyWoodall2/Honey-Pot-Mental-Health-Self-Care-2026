import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import FeatherIcon from "@react-native-vector-icons/feather";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { listMoods, moodStreak } from "@/src/api";
import { usesNativeTabs } from "@/src/navigation";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

const MOOD_EMOJIS = ["😢", "😕", "😐", "🙂", "😄"];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomChrome = usesNativeTabs ? insets.bottom : 0;
  const styles = useStyles();
  const { colors } = useTheme();

  const streakQ = useQuery({ queryKey: ["mood-streak"], queryFn: moodStreak });
  const moodsQ = useQuery({ queryKey: ["moods"], queryFn: listMoods });

  const streak = streakQ.data?.streak ?? 0;
  const lastMood = moodsQ.data?.[0];

  const openMoodLog = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/mood-log");
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: spacing.lg,
          paddingBottom: bottomChrome + spacing.xxl,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header} testID="home-header">
          <View>
            <Text style={styles.greetingSmall}>{greeting()},</Text>
            <Text style={styles.greeting}>friend 🍯</Text>
          </View>
          <View style={styles.streakBadge} testID="streak-badge">
            <FeatherIcon name="zap" size={16} color={colors.onBrandPrimary} />
            <Text style={styles.streakText}>{streak} day{streak === 1 ? "" : "s"}</Text>
          </View>
        </View>

        {/* Mood CTA */}
        <Pressable
          onPress={openMoodLog}
          testID="mood-log-cta"
          style={({ pressed }) => [styles.moodCta, pressed && { opacity: 0.9 }]}
        >
          <LinearGradient
            colors={["#F59E0B", "#D97706"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.moodCtaBg}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.moodCtaTitle}>How are you feeling today?</Text>
              <Text style={styles.moodCtaSub}>Tap to log your mood in a moment</Text>
            </View>
            <Text style={styles.moodCtaEmoji}>🍯</Text>
          </LinearGradient>
        </Pressable>

        {/* Last mood */}
        {lastMood ? (
          <View style={styles.lastMoodCard} testID="last-mood-card">
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
              <Text style={{ fontSize: 32 }}>{lastMood.mood}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.lastMoodTitle}>Last check-in</Text>
                <Text style={styles.lastMoodSub} numberOfLines={2}>
                  {lastMood.note?.trim() ? lastMood.note : "No note added"}
                </Text>
              </View>
            </View>
          </View>
        ) : null}

        {/* Quick actions */}
        <Text style={styles.sectionTitle}>Quick actions</Text>
        <View style={styles.grid}>
          <QuickCard
            testID="quick-breathe"
            icon="wind"
            label="Breathe"
            sub="4-7-8"
            onPress={() => router.push("/(tabs)/exercises")}
            bg={colors.brandTertiary}
            fg={colors.onBrandTertiary}
          />
          <QuickCard
            testID="quick-journal"
            icon="edit-3"
            label="Journal"
            sub="A quick note"
            onPress={() => router.push("/journal-entry")}
            bg={colors.surfaceTertiary}
            fg={colors.onSurfaceTertiary}
          />
          <QuickCard
            testID="quick-chat"
            icon="message-circle"
            label="Talk to Honey"
            sub="I'm listening"
            onPress={() => router.push("/(tabs)/chat")}
            bg={colors.brandSecondary}
            fg={colors.onBrandSecondary}
          />
          <QuickCard
            testID="quick-mood-history"
            icon="bar-chart-2"
            label="Mood history"
            sub={`${moodsQ.data?.length ?? 0} entries`}
            onPress={() => router.push("/(tabs)/journal")}
            bg={colors.surfaceSecondary}
            fg={colors.onSurfaceSecondary}
          />
        </View>

        <View style={styles.tipCard} testID="tip-card">
          <FeatherIcon name="sun" size={20} color={colors.brandPrimary} />
          <Text style={styles.tipText}>
            A small breath in, a slower breath out. Your pot of honey fills one drop at a time.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function QuickCard({
  icon,
  label,
  sub,
  onPress,
  bg,
  fg,
  testID,
}: {
  icon: string;
  label: string;
  sub: string;
  onPress: () => void;
  bg: string;
  fg: string;
  testID: string;
}) {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: "48%",
          padding: spacing.lg,
          borderRadius: radius.lg,
          backgroundColor: bg,
          minHeight: 120,
          justifyContent: "space-between",
        },
        pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
      ]}
    >
      <FeatherIcon name={icon as any} size={26} color={fg} />
      <View>
        <Text style={{ color: fg, fontSize: 16, fontWeight: "700" }}>{label}</Text>
        <Text style={{ color: fg, opacity: 0.7, fontSize: 12, marginTop: 2 }}>{sub}</Text>
      </View>
    </Pressable>
  );
}

const useStyles = makeStyles((colors) => ({
  root: { flex: 1, backgroundColor: colors.surface },
  header: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  greetingSmall: { color: colors.muted, fontSize: 16 },
  greeting: { color: colors.onSurface, fontSize: 28, fontWeight: "800" },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.brandPrimary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  streakText: { color: colors.onBrandPrimary, fontWeight: "700", fontSize: 13 },
  moodCta: {
    borderRadius: radius.lg,
    overflow: "hidden",
    shadowColor: colors.brandPrimary,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  moodCtaBg: {
    padding: spacing.xl,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  moodCtaTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "800" },
  moodCtaSub: { color: "#FFF7ED", fontSize: 13, marginTop: 4 },
  moodCtaEmoji: { fontSize: 48 },
  lastMoodCard: {
    marginTop: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  lastMoodTitle: { color: colors.onSurfaceSecondary, fontWeight: "700", fontSize: 14 },
  lastMoodSub: { color: colors.muted, fontSize: 13, marginTop: 2 },
  sectionTitle: {
    marginTop: spacing.xl,
    marginBottom: spacing.md,
    color: colors.onSurface,
    fontSize: 18,
    fontWeight: "700",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  tipCard: {
    marginTop: spacing.xl,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.brandTertiary,
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
  },
  tipText: { color: colors.onBrandTertiary, fontSize: 14, flex: 1, lineHeight: 20 },
}));
