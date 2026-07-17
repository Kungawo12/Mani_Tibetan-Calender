/**
 * CalendarScreen
 *
 * Month grid view. Each cell shows the Gregorian day number (English)
 * with the Tibetan day number underneath in Tibetan numerals — the only
 * place Tibetan script appears besides HomeScreen's hero number.
 * Tapping a day opens DayDetailSheet.
 */
import React, { useState, useMemo } from 'react';
import { View, Text, Pressable, StyleSheet, useColorScheme, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts, NotoSerifTibetan_400Regular } from '@expo-google-fonts/noto-serif-tibetan';
import { light, dark, spacing, radius } from '../theme/colors';
import { useMonth } from '../hooks/useCalendar';
import { useSchools } from '../hooks/useSchools';
import DayCell from '../components/DayCell';
import DayDetailSheet from '../components/DayDetailSheet';

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function CalendarScreen() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;
  const { schools } = useSchools();
  const [fontLoaded] = useFonts({ NotoSerifTibetan_400Regular });

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1); // 1-indexed
  const [selectedDay, setSelectedDay] = useState(null);

  const days = useMonth(year, month, schools);

  const leadingBlanks = useMemo(() => {
    const firstWeekday = new Date(year, month - 1, 1).getDay();
    return Array.from({ length: firstWeekday }, () => null);
  }, [year, month]);

  const gridData = [...leadingBlanks, ...days];

  const goPrevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setYear(now.getFullYear());
    setMonth(now.getMonth() + 1);
  };

  const isToday = (dayData) =>
    dayData &&
    dayData.gregorian.year === now.getFullYear() &&
    dayData.gregorian.month === now.getMonth() + 1 &&
    dayData.gregorian.day === now.getDate();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={goPrevMonth} style={styles.navButton}>
          <Text style={[styles.navArrow, { color: theme.primary }]}>‹</Text>
        </Pressable>
        <Pressable onPress={goToday}>
          <Text style={[styles.monthTitle, { color: theme.text }]}>
            {MONTH_NAMES[month - 1]} {year}
          </Text>
        </Pressable>
        <Pressable onPress={goNextMonth} style={styles.navButton}>
          <Text style={[styles.navArrow, { color: theme.primary }]}>›</Text>
        </Pressable>
      </View>

      <View style={styles.weekdayRow}>
        {WEEKDAY_LABELS.map((w, i) => (
          <Text key={i} style={[styles.weekdayLabel, { color: theme.textSecondary }]}>{w}</Text>
        ))}
      </View>

      <FlatList
        data={gridData}
        keyExtractor={(item, idx) => (item ? `${item.gregorian.year}-${item.gregorian.month}-${item.gregorian.day}` : `blank-${idx}`)}
        numColumns={7}
        renderItem={({ item }) => (
          <DayCell
            dayData={item}
            isToday={isToday(item)}
            fontLoaded={fontLoaded}
            onPress={setSelectedDay}
          />
        )}
        contentContainerStyle={styles.grid}
        style={{ flex: 1 }}
      />

      <View style={styles.legend}>
        <LegendItem color={theme.holy} label="Holy" />
        <LegendItem color={theme.auspicious} label="Auspicious" />
        <LegendItem color={theme.inauspicious} label="Inauspicious" />
        <LegendItem color={theme.gold} label="Holiday" dot />
      </View>

      <DayDetailSheet
        dayData={selectedDay}
        visible={!!selectedDay}
        onClose={() => setSelectedDay(null)}
        fontLoaded={fontLoaded}
      />
    </SafeAreaView>
  );
}

function LegendItem({ color, label, dot }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;
  return (
    <View style={styles.legendItem}>
      <View style={[dot ? styles.legendDotSmall : styles.legendDot, { backgroundColor: color }]} />
      <Text style={[styles.legendLabel, { color: theme.textSecondary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  navButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  navArrow: {
    fontSize: 28,
    fontWeight: '300',
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  weekdayRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.sm,
  },
  weekdayLabel: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
  },
  grid: {
    paddingHorizontal: spacing.sm,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendDotSmall: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  legendLabel: {
    fontSize: 11,
  },
});
