/**
 * DayCell
 *
 * One cell in the month grid. Shows the Gregorian day number (primary,
 * English) with the Tibetan day number underneath in Tibetan numeral
 * script (per product direction: Tibetan script is used only for calendar
 * day numbers, everything else stays English).
 *
 * Color coding: gold = holy, green = auspicious, red = inauspicious,
 * neutral = plain. A small dot marks days with a holiday. Doubled days
 * show a small "2×" tag.
 */
import React from 'react';
import { Pressable, View, Text, StyleSheet, useColorScheme } from 'react-native';
import { light, dark, spacing, radius, getQualityColor } from '../theme/colors';
import TibetanText from './TibetanText';

export default function DayCell({ dayData, isToday, onPress, fontLoaded }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;

  if (!dayData) {
    return <View style={styles.cell} />;
  }

  const quality = dayData.dayQuality?.quality ?? 'neutral';
  const qualityColor = getQualityColor(quality, theme);
  const hasHoliday = dayData.holidays?.length > 0;
  const gregorianDay = dayData.gregorian.day;
  const tibetanDay = dayData.tibetan.day;

  return (
    <Pressable
      onPress={() => onPress(dayData)}
      style={[
        styles.cell,
        { borderColor: theme.border },
        isToday && { borderColor: theme.primary, borderWidth: 2 },
      ]}
    >
      <View
        style={[
          styles.qualityDot,
          { backgroundColor: quality === 'neutral' ? 'transparent' : qualityColor },
        ]}
      />
      <Text style={[styles.gregorianDay, { color: theme.text }]}>{gregorianDay}</Text>
      <TibetanText
        day={tibetanDay}
        fontLoaded={fontLoaded}
        style={[styles.tibetanDay, { color: theme.textSecondary }]}
      />
      {dayData.tibetan.isDoubledDay && (
        <Text style={[styles.tag, { color: theme.primary }]}>2×</Text>
      )}
      {hasHoliday && <View style={[styles.holidayDot, { backgroundColor: theme.gold }]} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: '14.28%',
    aspectRatio: 0.85,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    paddingVertical: spacing.xs,
  },
  qualityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginBottom: 2,
  },
  gregorianDay: {
    fontSize: 15,
    fontWeight: '600',
  },
  tibetanDay: {
    fontSize: 11,
    marginTop: 1,
  },
  tag: {
    fontSize: 9,
    fontWeight: '700',
    position: 'absolute',
    top: 2,
    right: 2,
  },
  holidayDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    position: 'absolute',
    bottom: 4,
  },
});
