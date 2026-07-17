/**
 * HolidayCard
 *
 * Displays a single holiday: name, date, description, practices, and
 * karma multiplier. Used in DayDetailSheet, FestivalsScreen, and HomeScreen.
 */
import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { light, dark, spacing, radius } from '../theme/colors';
import KarmaBadge, { fullMultiplierLabel } from './KarmaBadge';

export default function HolidayCard({ holiday, dateLabel, compact = false }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
    >
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.name, { color: theme.text }]}>{holiday.name}</Text>
          {dateLabel ? (
            <Text style={[styles.date, { color: theme.textSecondary }]}>{dateLabel}</Text>
          ) : null}
        </View>
        <KarmaBadge multiplier={holiday.multiplier} />
      </View>

      {!compact && holiday.description ? (
        <Text style={[styles.description, { color: theme.textSecondary }]}>
          {holiday.description}
        </Text>
      ) : null}

      {!compact && holiday.practices?.length ? (
        <View style={styles.practicesRow}>
          {holiday.practices.map((p, i) => (
            <View key={i} style={[styles.practicePill, { backgroundColor: theme.surfaceAlt }]}>
              <Text style={[styles.practiceText, { color: theme.textSecondary }]}>{p}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {holiday.multiplier > 1 && !compact ? (
        <Text style={[styles.multiplierExplain, { color: theme.goldDark }]}>
          Merit of actions today is multiplied {fullMultiplierLabel(holiday.multiplier)}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
  },
  date: {
    fontSize: 12,
    marginTop: 2,
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.sm,
  },
  practicesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  practicePill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  practiceText: {
    fontSize: 11,
  },
  multiplierExplain: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: spacing.sm,
  },
});
