/**
 * EnergyBar
 *
 * Simple horizontal bar indicator for a life-force energy level
 * (Lungta, Sok, Lü, Wangthang, La). Levels: 'Strong' | 'Good' | 'Moderate' |
 * 'Weak' | 'Very weak' — matches the strings returned by
 * astrology.getLifeEnergies().
 */
import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { light, dark, spacing, radius } from '../theme/colors';

const LEVEL_FILL = {
  Strong: 1,
  Good: 0.75,
  Moderate: 0.5,
  Weak: 0.25,
  'Very weak': 0.1,
};

export default function EnergyBar({ label, level, description }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;
  const fill = LEVEL_FILL[level] ?? 0.5;

  const fillColor =
    fill >= 0.75 ? theme.auspicious : fill >= 0.5 ? theme.gold : theme.inauspicious;

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
        <Text style={[styles.level, { color: fillColor }]}>{level}</Text>
      </View>
      <View style={[styles.track, { backgroundColor: theme.surfaceAlt }]}>
        <View style={[styles.fill, { width: `${fill * 100}%`, backgroundColor: fillColor }]} />
      </View>
      {description ? (
        <Text style={[styles.description, { color: theme.textSecondary }]}>{description}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  level: {
    fontSize: 13,
    fontWeight: '600',
  },
  track: {
    height: 8,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
  },
  description: {
    fontSize: 12,
    marginTop: spacing.xs,
  },
});
