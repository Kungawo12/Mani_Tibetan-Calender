import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  useColorScheme,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { light, dark, spacing, radius } from '../theme/colors';
import { useSchools } from '../hooks/useSchools';
import calendar from '../calendar';
import FestivalDetailModal from '../components/FestivalDetailModal';
import KarmaBadge from '../components/KarmaBadge';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const SCHOOL_COLORS = {
  gelug: '#D4AF37',
  nyingma: '#C44B1E',
  kagyu: '#2C6EA8',
  sakya: '#8A1B8A',
  bon: '#2D7A3A',
  all: '#6B6258',
};

export default function FestivalsScreen() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;
  const { schools, region } = useSchools();

  const [selectedHoliday, setSelectedHoliday] = useState(null);
  const [selectedDateLabel, setSelectedDateLabel] = useState('');

  const sections = useMemo(() => {
    // Use calendar.getAllHolidays (not a direct holidays.js import)
    const regions = region && region !== 'all' ? [region, 'all'] : ['all'];
    const holidays = calendar.getAllHolidays(schools, regions);

    const now = new Date();
    const currentTib = calendar.convertToTibetan(
      now.getFullYear(), now.getMonth() + 1, now.getDate()
    );

    const withDates = holidays.map((h) => {
      let dateLabel = 'Annual observance';
      let sortKey = 9999;
      let monthKey = 'Other';

      if (h.gregorianMonth) {
        sortKey = h.gregorianMonth * 100 + h.gregorianDay;
        monthKey = MONTH_NAMES[h.gregorianMonth - 1];
        dateLabel = `${MONTH_NAMES[h.gregorianMonth - 1]} ${h.gregorianDay}`;
      } else if (h.monthlyRecurrence) {
        dateLabel = `Tibetan day ${h.day} every month`;
        sortKey = -1;
        monthKey = 'Recurring monthly';
      } else {
        const g = calendar.convertToGregorian(currentTib.tibetanYear, h.month, h.day);
        if (g) {
          sortKey = g.month * 100 + g.day;
          monthKey = MONTH_NAMES[g.month - 1];
          dateLabel = `${MONTH_NAMES[g.month - 1]} ${g.day}`;
        } else {
          sortKey = (h.month ?? 0) * 100 + (h.day ?? 0);
          monthKey = h.month ? `Month ${h.month}` : 'Tibetan calendar';
          dateLabel = h.month ? `Tibetan month ${h.month}, day ${h.day}` : 'Tibetan calendar';
        }
      }

      return { ...h, dateLabel, sortKey, monthKey };
    });

    // Group by month
    const monthMap = {};
    for (const h of withDates) {
      if (!monthMap[h.monthKey]) monthMap[h.monthKey] = [];
      monthMap[h.monthKey].push(h);
    }

    // Sort within each month by sortKey
    for (const key of Object.keys(monthMap)) {
      monthMap[key].sort((a, b) => a.sortKey - b.sortKey);
    }

    // Build sections ordered by the first sortKey in each group
    const monthOrder = Object.keys(monthMap).sort((a, b) => {
      const aMin = Math.min(...monthMap[a].map((h) => h.sortKey));
      const bMin = Math.min(...monthMap[b].map((h) => h.sortKey));
      return aMin - bMin;
    });

    return monthOrder.map((m) => ({ title: m, data: monthMap[m] }));
  }, [schools, region]);

  const handlePress = (holiday, dateLabel) => {
    setSelectedHoliday(holiday);
    setSelectedDateLabel(dateLabel);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <Text style={[styles.title, { color: theme.text }]}>Festivals</Text>
      <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
        {sections.reduce((n, s) => n + s.data.length, 0)} observances for your tradition
      </Text>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <View style={[styles.sectionHeader, { backgroundColor: theme.background }]}>
            <View style={[styles.sectionHeaderLine, { backgroundColor: theme.divider }]} />
            <Text style={[styles.sectionHeaderText, { color: theme.textSecondary }]}>
              {section.title.toUpperCase()}
            </Text>
            <View style={[styles.sectionHeaderLine, { backgroundColor: theme.divider }]} />
          </View>
        )}
        renderItem={({ item }) => (
          <FestivalRow
            holiday={item}
            onPress={() => handlePress(item, item.dateLabel)}
            theme={theme}
          />
        )}
        contentContainerStyle={styles.list}
        style={{ flex: 1 }}
      />

      <FestivalDetailModal
        holiday={selectedHoliday}
        dateLabel={selectedDateLabel}
        visible={!!selectedHoliday}
        onClose={() => setSelectedHoliday(null)}
      />
    </SafeAreaView>
  );
}

function FestivalRow({ holiday, onPress, theme }) {
  const schoolColor = SCHOOL_COLORS[holiday.schools?.[0]] ?? SCHOOL_COLORS.all;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: pressed ? theme.surfaceAlt : theme.surface,
          borderColor: theme.border,
        },
      ]}
      onPress={onPress}
    >
      {/* Left accent line */}
      <View style={[styles.rowAccent, { backgroundColor: schoolColor }]} />

      <View style={styles.rowContent}>
        <View style={styles.rowTop}>
          <Text style={[styles.rowName, { color: theme.text }]} numberOfLines={2}>
            {holiday.name}
          </Text>
          {holiday.multiplier > 1 && <KarmaBadge multiplier={holiday.multiplier} />}
        </View>

        <Text style={[styles.rowDate, { color: theme.primary }]}>{holiday.dateLabel}</Text>

        {holiday.description ? (
          <Text style={[styles.rowDesc, { color: theme.textSecondary }]} numberOfLines={2}>
            {holiday.description}
          </Text>
        ) : null}

        <View style={styles.rowFooter}>
          {holiday.practices?.slice(0, 2).map((p, i) => (
            <View
              key={i}
              style={[styles.practicePill, { backgroundColor: theme.surfaceAlt }]}
            >
              <Text style={[styles.practiceText, { color: theme.textSecondary }]}>{p}</Text>
            </View>
          ))}
          <Text style={[styles.tapHint, { color: theme.textSecondary }]}>Details →</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: {
    fontSize: 26,
    fontWeight: '800',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  subtitle: {
    fontSize: 13,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  sectionHeaderLine: { flex: 1, height: 1 },
  sectionHeaderText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  list: { paddingHorizontal: spacing.lg, paddingBottom: 80 },
  row: {
    borderRadius: radius.lg,
    borderWidth: 1,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  rowAccent: {
    width: 4,
    minHeight: '100%',
  },
  rowContent: {
    flex: 1,
    padding: spacing.md,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: 3,
  },
  rowName: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    lineHeight: 22,
  },
  rowDate: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  rowDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: spacing.xs,
  },
  rowFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: 4,
  },
  practicePill: {
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  practiceText: { fontSize: 11 },
  tapHint: {
    fontSize: 11,
    marginLeft: 'auto',
  },
});
