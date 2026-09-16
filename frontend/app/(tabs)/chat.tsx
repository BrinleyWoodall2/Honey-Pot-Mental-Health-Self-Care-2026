import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import FeatherIcon from "@react-native-vector-icons/feather";
import * as Haptics from "expo-haptics";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { chatHistory, chatSend, ChatMessage } from "@/src/api";
import { usesNativeTabs } from "@/src/navigation";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

const SUGGESTIONS = [
  "I feel anxious today",
  "I need to vent",
  "Help me calm down",
];

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const bottomChrome = usesNativeTabs ? insets.bottom : 0;
  const styles = useStyles();
  const { colors } = useTheme();
  const qc = useQueryClient();
  const listRef = useRef<FlatList>(null);
  const [text, setText] = useState("");

  const historyQ = useQuery({ queryKey: ["chat", "default"], queryFn: () => chatHistory("default") });
  const messages: ChatMessage[] = historyQ.data ?? [];

  const sendMut = useMutation({
    mutationFn: (t: string) => chatSend(t, "default"),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["chat", "default"] }),
  });

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messages.length, sendMut.isPending]);

  const send = (t: string) => {
    const value = t.trim();
    if (!value || sendMut.isPending) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setText("");
    sendMut.mutate(value);
  };

  const showEmpty = !historyQ.isLoading && messages.length === 0 && !sendMut.isPending;

  return (
    <KeyboardAvoidingView
      style={[styles.root, { paddingTop: insets.top }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
    >
      <View style={styles.header}>
        <View style={styles.avatarSm}><Text style={{ fontSize: 20 }}>🍯</Text></View>
        <View>
          <Text style={styles.title}>Honey</Text>
          <Text style={styles.subtitle}>your gentle companion</Text>
        </View>
      </View>

      {historyQ.isLoading ? (
        <ActivityIndicator color={colors.brandPrimary} style={{ marginTop: 40 }} />
      ) : showEmpty ? (
        <View style={styles.emptyWrap} testID="chat-empty">
          <View style={styles.avatarLg}><Text style={{ fontSize: 40 }}>🍯</Text></View>
          <Text style={styles.emptyTitle}>Hi, I'm Honey.</Text>
          <Text style={styles.emptySub}>
            I'm here to listen, without judgement. What's on your mind?
          </Text>
          <View style={{ gap: spacing.sm, width: "100%", marginTop: spacing.lg }}>
            {SUGGESTIONS.map((s) => (
              <Pressable
                key={s}
                testID={`chat-suggestion-${s}`}
                onPress={() => send(s)}
                style={({ pressed }) => [styles.suggestion, pressed && { opacity: 0.8 }]}
              >
                <Text style={styles.suggestionText}>{s}</Text>
                <FeatherIcon name="arrow-right" size={16} color={colors.brandPrimary} />
              </Pressable>
            ))}
          </View>
        </View>
      ) : (
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={{
            paddingHorizontal: spacing.lg,
            paddingBottom: spacing.md,
            gap: spacing.sm,
          }}
          renderItem={({ item }) => <Bubble message={item} />}
          ListFooterComponent={
            sendMut.isPending ? (
              <View style={[styles.bubble, styles.bubbleAI]} testID="chat-typing">
                <Text style={styles.bubbleAIText}>Honey is thinking…</Text>
              </View>
            ) : null
          }
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        />
      )}

      <View
        style={[
          styles.inputRow,
          { paddingBottom: bottomChrome + spacing.sm },
        ]}
      >
        <TextInput
          testID="chat-input"
          value={text}
          onChangeText={setText}
          placeholder="Share what's on your mind…"
          placeholderTextColor={colors.muted}
          style={styles.input}
          multiline
          maxLength={800}
          returnKeyType="send"
          blurOnSubmit={false}
          onSubmitEditing={() => send(text)}
        />
        <Pressable
          testID="chat-send"
          onPress={() => send(text)}
          disabled={!text.trim() || sendMut.isPending}
          style={({ pressed }) => [
            styles.sendBtn,
            (!text.trim() || sendMut.isPending) && { opacity: 0.5 },
            pressed && { opacity: 0.8 },
          ]}
        >
          <FeatherIcon name="send" size={18} color={colors.onBrandPrimary} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function Bubble({ message }: { message: ChatMessage }) {
  const styles = useStyles();
  const isUser = message.role === "user";
  return (
    <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleAI]} testID={`chat-bubble-${message.role}`}>
      <Text style={isUser ? styles.bubbleUserText : styles.bubbleAIText}>{message.text}</Text>
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  root: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  avatarSm: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarLg: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.lg,
  },
  title: { color: colors.onSurface, fontSize: 18, fontWeight: "800" },
  subtitle: { color: colors.muted, fontSize: 12 },
  emptyWrap: {
    flex: 1,
    padding: spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: { color: colors.onSurface, fontSize: 22, fontWeight: "800" },
  emptySub: { color: colors.muted, fontSize: 14, textAlign: "center", marginTop: spacing.sm, lineHeight: 20 },
  suggestion: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.brandTertiary,
  },
  suggestionText: { color: colors.onBrandTertiary, fontSize: 14, fontWeight: "600" },
  bubble: {
    maxWidth: "82%",
    padding: spacing.md,
    borderRadius: radius.lg,
  },
  bubbleUser: {
    alignSelf: "flex-end",
    backgroundColor: colors.brandPrimary,
    borderBottomRightRadius: 6,
  },
  bubbleUserText: { color: colors.onBrandPrimary, fontSize: 15, lineHeight: 21 },
  bubbleAI: {
    alignSelf: "flex-start",
    backgroundColor: colors.surfaceSecondary,
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bubbleAIText: { color: colors.onSurfaceSecondary, fontSize: 15, lineHeight: 21 },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.onSurface,
    fontSize: 15,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
}));
