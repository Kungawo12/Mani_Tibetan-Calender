/**
 * KarmaBadge
 *
 * Gold pill badge showing the karma multiplier for a day (e.g. "×10M").
 * Understated but visible — per design direction, not a flashy element.
 */
import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { light, dark, radius, spacing } from '../theme/colors';
import calendar from '../calendar';

function shortMultiplier(multiplier) {
  if (multiplier >= 10000000) return '×10M';
  if (multiplier >= 1000000) return '×1M';
  if (multiplier >= 100000) return '×100K';
  if (multiplier >= 1000) return '×1K';
  if (multiplier >= 100) return '×100';
  if (multiplier >= 10) return '×10';
  return null;
}

export default function KarmaBadge({ multiplier, size = 'md' }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;
  const label = shortMultiplier(multiplier);

  if (!label) return null;

  const isMajor = multiplier >= 10000000;

  return (
    <View
      style={[
        styles.badge,
        size === 'lg' && styles.badgeLg,
        {
          backgroundColor: isMajor ? theme.gold : theme.surfaceAlt,
          borderColor: theme.goldDark,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          size === 'lg' && styles.textLg,
          { color: isMajor ? theme.primaryDark : theme.goldDark },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

export function fullMultiplierLabel(multiplier) {
  return calendar.formatMultiplier(multiplier);
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeLg: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  textLg: {
    fontSize: 16,
  },
});
