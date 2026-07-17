/**
 * DayDetailSheet
 *
 * Bottom sheet (Modal-based) shown when a user taps a day in the calendar
 * grid. Shows full detail for that day: Tibetan date, lunar phase, quality,
 * karma multiplier, annual Mewa, and any holidays. Mirrors HomeScreen's
 * hero card but for an arbitrary selected day.
 */
import React from 'react';
import { View, Text, Modal, Pressable, ScrollView, StyleSheet, useColorScheme } from 'react-native';
import { light, dark, spacing, radius, getQualityColor, getQualitySymbol } from '../theme/colors';
import TibetanText from './TibetanText';
import KarmaBadge, { fullMultiplierLabel } from './KarmaBadge';
import HolidayCard from './HolidayCard';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function DayDetailSheet({ dayData, visible, onClose, fontLoaded }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;

  if (!dayData) return null;

  const quality = dayData.dayQuality?.quality ?? 'neutral';
  const qualityColor = getQualityColor(quality, theme);
  const qualitySymbol = getQualitySymbol(quality);

  const gregorianLabel = `${MONTH_NAMES[dayData.gregorian.month - 1]} ${dayData.gregorian.day}, ${dayData.gregorian.year}`;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={[styles.sheet, { backgroundColor: theme.background }]}>
        <View style={[styles.handle, { backgroundColor: theme.border }]} />

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.topRow}>
            <View>
              <Text style={[styles.gregorianLabel, { color: theme.textSecondary }]}>{gregorianLabel}</Text>
              <View style={styles.dateRow}>
                <TibetanText
                  day={dayData.tibetan.day}
                  fontLoaded={fontLoaded}
                  bold
                  style={[styles.tibetanDay, { color: theme.primary }]}
                />
                <View style={{ marginLeft: spacing.sm }}>
                  <Text style={[styles.monthName, { color: theme.text }]}>
                    {dayData.tibetan.monthName}, day {dayData.tibetan.day}
                  </Text>
                  <Text style={[styles.yearName, { color: theme.textSecondary }]}>
                    {dayData.tibetan.yearName} Year
                  </Text>
                </View>
              </View>
            </View>
            <Pressable onPress={onClose} style={styles.closeButton}>
              <Text style={[styles.closeText, { color: theme.textSecondary }]}>✕</Text>
            </Pressable>
          </View>

          <View style={[styles.qualityPill, { backgroundColor: qualityColor + '22', borderColor: qualityColor }]}>
            <Text style={[styles.qualitySymbol, { color: qualityColor }]}>{qualitySymbol}</Text>
            <Text style={[styles.qualityLabel, { color: qualityColor }]}>{dayData.dayQuality?.label ?? 'Neutral'}</Text>
          </View>

          <View style={[styles.row, { borderColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.textSecondary }]}>Lunar phase</Text>
            <Text style={[styles.rowValue, { color: theme.text }]}>{dayData.lunarPhase?.name}</Text>
          </View>

          {dayData.karmaMultiplier > 1 && (
            <View style={[styles.row, { borderColor: theme.border }]}>
              <Text style={[styles.rowLabel, { color: theme.textSecondary }]}>Karma multiplier</Text>
              <KarmaBadge multiplier={dayData.karmaMultiplier} />
            </View>
          )}
          {dayData.karmaMultiplier > 1 && (
            <Text style={[styles.multiplierNote, { color: theme.goldDark }]}>
              Actions today carry merit multiplied {fullMultiplierLabel(dayData.karmaMultiplier)}
            </Text>
          )}

          {dayData.tibetan.isDoubledDay && (
            <Text style={[styles.note, { color: theme.textSecondary }]}>
              This is a doubled day in the lunar calendar.
            </Text>
          )}
          {dayData.tibetan.skippedDay && (
            <Text style={[styles.note, { color: theme.textSecondary }]}>
              This day is skipped in the lunar calendar.
            </Text>
          )}

          {dayData.holidays?.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Observances</Text>
              {dayData.holidays.map((h, i) => (
                <HolidayCard key={i} holiday={h} />
              ))}
            </View>
          )}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Annual energy</Text>
            <View style={[styles.mewaCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.mewaTitle, { color: theme.text }]}>
                {dayData.annualMewaData?.name ?? `Mewa ${dayData.annualMewa}`}
              </Text>
              <Text style={[styles.mewaDescription, { color: theme.textSecondary }]}>
                {dayData.annualMewaData?.description ?? ''}
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: '85%',
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingTop: spacing.sm,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: spacing.sm,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  gregorianLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tibetanDay: {
    fontSize: 40,
  },
  monthName: {
    fontSize: 16,
    fontWeight: '700',
  },
  yearName: {
    fontSize: 13,
    marginTop: 2,
  },
  closeButton: {
    padding: spacing.xs,
  },
  closeText: {
    fontSize: 18,
  },
  qualityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    gap: 4,
    marginTop: spacing.md,
  },
  qualitySymbol: {
    fontSize: 13,
  },
  qualityLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    marginTop: spacing.sm,
  },
  rowLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  multiplierNote: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: -spacing.xs,
    marginBottom: spacing.xs,
  },
  note: {
    fontSize: 12,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  section: {
    marginTop: spacing.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  mewaCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  mewaTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  mewaDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
});
