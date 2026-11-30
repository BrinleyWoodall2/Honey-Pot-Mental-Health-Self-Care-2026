import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';

import { colors, radii, shadow, spacing, type } from '@/constants/theme';

export function Card({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={type.heading}>{title}</Text>
      {subtitle ? <Text style={[type.small, { marginTop: 2 }]}>{subtitle}</Text> : null}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  tone = 'honey',
  disabled,
  loading,
  style,
}: {
  label: string;
  onPress: () => void;
  tone?: 'honey' | 'leaf' | 'ghost' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const tones: Record<string, { bg: string; fg: string }> = {
    honey: { bg: colors.honey, fg: colors.ink },
    leaf: { bg: colors.leaf, fg: colors.white },
    ghost: { bg: 'rgba(107,74,47,0.10)', fg: colors.ink },
    danger: { bg: 'rgba(196,87,74,0.14)', fg: colors.danger },
  };
  const t = tones[tone];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: t.bg },
        pressed && styles.pressed,
        (disabled || loading) && styles.disabled,
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={t.fg} /> : <Text style={[styles.buttonText, { color: t.fg }]}>{label}</Text>}
    </Pressable>
  );
}

export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text>
    </Pressable>
  );
}

export function Field(props: TextInputProps & { label?: string }) {
  const { label, style, ...rest } = props;
  return (
    <View style={{ marginBottom: spacing.md }}>
      {label ? <Text style={[type.small, { marginBottom: 6 }]}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.inkSoft}
        {...rest}
        style={[styles.input, style as any]}
      />
    </View>
  );
}

export function ScaleRow({
  value,
  onChange,
  lowLabel,
  highLabel,
  min = 1,
  max = 10,
}: {
  value: number;
  onChange: (v: number) => void;
  lowLabel: string;
  highLabel: string;
  min?: number;
  max?: number;
}) {
  const items = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  return (
    <View>
      <View style={styles.scaleRow}>
        {items.map((n) => (
          <Pressable
            key={n}
            onPress={() => onChange(n)}
            accessibilityRole="button"
            accessibilityLabel={`${n}`}
            style={[styles.scaleDot, value === n && styles.scaleDotActive]}
          >
            <Text style={[styles.scaleText, value === n && styles.scaleTextActive]}>{n}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.scaleLabels}>
        <Text style={type.small}>{lowLabel}</Text>
        <Text style={type.small}>{highLabel}</Text>
      </View>
    </View>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={[type.small, { textAlign: 'center' }]}>{body}</Text>
      {action}
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View style={styles.empty}>
      <Text style={[type.heading, { color: colors.danger }]}>Something went wrong</Text>
      <Text style={[type.small, { textAlign: 'center' }]}>{message}</Text>
      {onRetry ? <PrimaryButton label="Try again" tone="ghost" onPress={onRetry} style={{ marginTop: spacing.md }} /> : null}
    </View>
  );
}

export function Loader({ label = 'Loading' }: { label?: string }) {
  return (
    <View style={styles.empty}>
      <ActivityIndicator color={colors.honeyDeep} size="large" />
      <Text style={[type.small, { marginTop: spacing.sm }]}>{label}</Text>
    </View>
  );
}

export function StatTile({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, tone ? { color: tone } : null]}>{value}</Text>
      <Text style={type.small}>{label}</Text>
    </View>
  );
}

export function ProgressBar({ progress, tone }: { progress: number; tone?: string }) {
  const pct = Math.max(0, Math.min(1, progress));
  return (
    <View style={styles.barTrack}>
      <View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: tone ?? colors.honey }]} />
    </View>
  );
}

export function SectionDivider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.65)',
    ...shadow,
  },
  sectionTitle: { marginBottom: spacing.sm },
  button: {
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonText: { fontSize: 15, fontWeight: '800' },
  pressed: { opacity: 0.75, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.45 },
  chip: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(107,74,47,0.08)',
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(107,74,47,0.12)',
  },
  chipSelected: { backgroundColor: colors.leaf, borderColor: colors.leafDeep },
  chipText: { fontSize: 13, fontWeight: '700', color: colors.inkSoft },
  chipTextSelected: { color: colors.white },
  input: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.ink,
    borderWidth: 1,
    borderColor: colors.line,
  },
  scaleRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 6 },
  scaleDot: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(107,74,47,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(107,74,47,0.12)',
  },
  scaleDotActive: { backgroundColor: colors.honey, borderColor: colors.honeyDeep },
  scaleText: { fontSize: 13, fontWeight: '700', color: colors.inkSoft },
  scaleTextActive: { color: colors.ink },
  scaleLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  empty: { alignItems: 'center', justifyContent: 'center', padding: spacing.lg, gap: 6 },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: colors.ink },
  stat: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: radii.md,
    padding: spacing.sm,
    alignItems: 'center',
  },
  statValue: { fontSize: 20, fontWeight: '800', color: colors.ink },
  barTrack: {
    height: 12,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(107,74,47,0.12)',
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: radii.pill },
  divider: { height: 1, backgroundColor: colors.line, marginVertical: spacing.md },
});
