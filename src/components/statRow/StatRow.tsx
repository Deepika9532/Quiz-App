import { StyleSheet, Text, View } from 'react-native';

import { colors, radius } from '../../theme/theme';

type Stat = { label: string; value: string; color?: string };

/** A few key figures side by side. */
export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <View style={styles.row}>
      {stats.map(({ label, value, color = colors.text }, i) => (
        <View key={label} style={[styles.stat, i > 0 && styles.divided]}>
          <Text style={[styles.value, { color }]}>{value}</Text>
          <Text style={styles.label}>{label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingVertical: 14,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 4,
  },
  divided: {
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
  },
  value: {
    fontSize: 24,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  label: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
