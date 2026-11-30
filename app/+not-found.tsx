import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, type } from '@/constants/theme';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Lost in the woods' }} />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>This page is not in the forest</Text>
          <Text style={styles.body}>Nothing lives here. The pot is still where you left it.</Text>
          <Link href="/" style={styles.link}>
            <Text style={styles.linkText}>Back to the pot</Text>
          </Link>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: { ...type.title, textAlign: 'center' },
  body: { ...type.small, textAlign: 'center' },
  link: { marginTop: spacing.sm, paddingVertical: spacing.sm },
  linkText: { ...type.body, color: colors.leafDeep, fontWeight: '800' },
});
