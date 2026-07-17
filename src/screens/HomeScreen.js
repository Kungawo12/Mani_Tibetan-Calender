import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  useColorScheme,
  RefreshControl,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts, NotoSerifTibetan_400Regular } from '@expo-google-fonts/noto-serif-tibetan';
import { light, dark, spacing, radius, getQualityColor, getQualitySymbol } from '../theme/colors';
import { useDay } from '../hooks/useCalendar';
import { useSchools } from '../hooks/useSchools';
import TibetanText from '../components/TibetanText';
import KarmaBadge, { fullMultiplierLabel } from '../components/KarmaBadge';
import HolidayCard from '../components/HolidayCard';
import calendar from '../calendar';

const SHORT_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const MOON_EMOJI = {
  'New moon': '🌑',
  'Waxing crescent': '🌒',
  'First quarter': '🌓',
  'Waxing gibbous': '🌔',
  'Full moon': '🌕',
  'Waning gibbous': '🌖',
  'Last quarter': '🌗',
  'Waning crescent': '🌘',
};

export default function HomeScreen({ navigation }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;
  const { schools, birthYear, birthGender } = useSchools();
  const [fontLoaded] = useFonts({ NotoSerifTibetan_400Regular });

  const [today, setToday] = useState(() => new Date());
  const dayData = useDay(today, schools);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setToday(new Date());
    setRefreshing(false);
  }, []);

  const quality = dayData.dayQuality?.quality ?? 'neutral';
  const qualityColor = getQualityColor(quality, theme);
  const qualitySymbol = getQualitySymbol(quality);
  const lunarPhase = dayData.lunarPhase?.phase ?? '';
  const moonEmoji = MOON_EMOJI[lunarPhase] ?? '🌙';
  const isSpecialDay = quality === 'holy' || dayData.lunarPhase?.isSpecial;

  // Tshe-lha quality label — shown instead of the generic quality label
  const tsheLha = dayData.tsheLha;
  const tsheLhaColor =
    tsheLha?.id === 'rgyal' ? theme.gold :
    tsheLha?.id === 'dga' || tsheLha?.id === 'bzang' ? theme.auspicious :
    tsheLha?.id === 'nub' ? theme.inauspicious :
    theme.textSecondary;

  // Ceremony markers (Sojong, Tshogs, etc.)
  const ceremonies = dayData.ceremonyDays ?? [];

  const dateLabel = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // Personal forecast (only when birth year is set)
  const personalForecast = useMemo(() => {
    if (!birthYear) return null;
    try {
      return calendar.getPersonalForecast(
        birthYear, 1, 15,       // use Jan 15 as proxy birth date (year-level only)
        birthGender || 'male',
        dayData.tibetan.year
      );
    } catch {
      return null;
    }
  }, [birthYear, birthGender, dayData.tibetan.year]);

  // Next 5 days that have at least one festival
  const upcoming = useMemo(() => {
    const results = [];
    for (let i = 1; i <= 21; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dd = calendar.getDay(
        d.getFullYear(), d.getMonth() + 1, d.getDate(), schools
      );
      if (dd.holidays.length > 0) {
        results.push({ date: d, dayData: dd });
      }
      if (results.length >= 5) break;
    }
    return results;
  }, [today.toDateString(), JSON.stringify(schools)]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
          />
        }
      >
        {/* App header */}
        <View style={styles.appHeader}>
          <Text style={[styles.appName, { color: theme.primary }]}>མཎི་ · MANI</Text>
          <Pressable
            style={[styles.settingsBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={[styles.settingsIcon, { color: theme.textSecondary }]}>⚙</Text>
          </Pressable>
        </View>

        {/* Gregorian date */}
        <Text style={[styles.gregorianDate, { color: theme.textSecondary }]}>{dateLabel}</Text>

        {/* Hero card */}
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: theme.surface,
              borderColor: isSpecialDay ? qualityColor + '66' : theme.border,
              borderWidth: isSpecialDay ? 2 : 1,
            },
          ]}
        >
          {/* Top row: Tshe-lha quality + karma badge */}
          <View style={styles.heroBadgeRow}>
            {tsheLha ? (
              <View style={styles.tsheLhaRow}>
                <View
                  style={[
                    styles.tsheLhaPill,
                    { backgroundColor: tsheLhaColor + '18', borderColor: tsheLhaColor + '80' },
                  ]}
                >
                  <Text style={[styles.tsheLhaTib, { color: tsheLhaColor }]}>{tsheLha.nameTib}</Text>
                  <Text style={[styles.tsheLhaEng, { color: tsheLhaColor }]}>{tsheLha.nameEng}</Text>
                </View>
                {/* School-quality badge (holy/auspicious/inauspicious) if relevant */}
                {quality !== 'neutral' && (
                  <View
                    style={[
                      styles.qualityPill,
                      { backgroundColor: qualityColor + '18', borderColor: qualityColor + '80' },
                    ]}
                  >
                    <Text style={[styles.qualitySymbol, { color: qualityColor }]}>{qualitySymbol}</Text>
                    <Text style={[styles.qualityLabel, { color: qualityColor }]}>
                      {dayData.dayQuality?.label}
                    </Text>
                  </View>
                )}
              </View>
            ) : (
              <View
                style={[
                  styles.qualityPill,
                  { backgroundColor: qualityColor + '18', borderColor: qualityColor + '80' },
                ]}
              >
                <Text style={[styles.qualitySymbol, { color: qualityColor }]}>{qualitySymbol}</Text>
                <Text style={[styles.qualityLabel, { color: qualityColor }]}>
                  {dayData.dayQuality?.label ?? 'Neutral day'}
                </Text>
              </View>
            )}
            {dayData.karmaMultiplier > 1 && (
              <KarmaBadge multiplier={dayData.karmaMultiplier} />
            )}
          </View>

          {/* Giant Tibetan day number */}
          <View style={styles.heroCenter}>
            <TibetanText
              day={dayData.tibetan.day}
              fontLoaded={fontLoaded}
              bold
              style={[styles.heroBigNumber, { color: theme.primary }]}
            />
          </View>

          {/* Month · Year */}
          <View style={styles.heroDateInfo}>
            <Text style={[styles.heroMonthDay, { color: theme.text }]}>
              {dayData.tibetan.monthName}
              {dayData.tibetan.isLeapMonth ? ' (Leap)' : ''}
              {', day '}
              {dayData.tibetan.day}
            </Text>
            <Text style={[styles.heroYear, { color: theme.textSecondary }]}>
              {dayData.tibetan.yearName} Year
              {dayData.tibetan.rabjung ? ` · Rabjung ${dayData.tibetan.rabjung}` : ''}
              {` · ${dayData.tibetan.year}`}
            </Text>
          </View>

          {/* Ceremony markers — Sojong, Tsog, etc. */}
          {ceremonies.length > 0 && (
            <View style={styles.ceremoniesRow}>
              {ceremonies.map((c, i) => (
                <View key={i} style={[styles.ceremonyTag, { backgroundColor: theme.gold + '20', borderColor: theme.gold + '50' }]}>
                  <Text style={[styles.ceremonyTib, { color: theme.goldDark }]}>{c.nameTib}</Text>
                  <Text style={[styles.ceremonyName, { color: theme.goldDark }]}>{c.name}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={[styles.divider, { backgroundColor: theme.divider }]} />

          {/* Lunar phase + merit note */}
          <View style={styles.heroFooter}>
            <Text style={[styles.lunarPhase, { color: theme.text }]}>
              {moonEmoji}{'  '}{lunarPhase || `Day ${dayData.tibetan.day}`}
            </Text>
            {dayData.karmaMultiplier > 1 && (
              <View style={[styles.meritTag, { backgroundColor: theme.gold + '28' }]}>
                <Text style={[styles.meritTagText, { color: theme.goldDark }]}>
                  Merit ×{dayData.karmaMultiplier}
                </Text>
              </View>
            )}
          </View>

          {dayData.karmaMultiplier > 1 && (
            <Text style={[styles.multiplierFull, { color: theme.goldDark }]}>
              Actions today carry {fullMultiplierLabel(dayData.karmaMultiplier)} merit.
            </Text>
          )}
          {tsheLha && (
            <Text style={[styles.tsheLhaDesc, { color: theme.textSecondary }]}>
              {tsheLha.desc}
            </Text>
          )}
        </View>

        {/* Today's observances */}
        {dayData.holidays?.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
              TODAY'S OBSERVANCES
            </Text>
            {dayData.holidays.map((h, i) => (
              <HolidayCard key={i} holiday={h} />
            ))}
          </View>
        )}

        {/* Coming up */}
        {upcoming.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>COMING UP</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.upcomingList}
            >
              {upcoming.map(({ date, dayData: dd }, i) => (
                <View
                  key={i}
                  style={[
                    styles.upcomingCard,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                >
                  <Text style={[styles.upcomingDate, { color: theme.primary }]}>
                    {SHORT_MONTHS[date.getMonth()]} {date.getDate()}
                  </Text>
                  {dd.holidays.map((h, j) => (
                    <Text
                      key={j}
                      style={[styles.upcomingHoliday, { color: theme.text }]}
                      numberOfLines={2}
                    >
                      {h.name}
                    </Text>
                  ))}
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Personal forecast — only shown when birth year is set */}
        {personalForecast && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
              YOUR ASTROLOGY
            </Text>
            <View
              style={[
                styles.forecastCard,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <View style={styles.forecastHeader}>
                <Text style={[styles.forecastAnimal, { color: theme.primary }]}>
                  {personalForecast.chart?.animal ?? ''} · {personalForecast.chart?.element ?? ''} Element
                </Text>
                <View
                  style={[
                    styles.lungtaTag,
                    {
                      backgroundColor:
                        personalForecast.energies?.lungta?.level === 'High'
                          ? theme.auspicious + '20'
                          : personalForecast.energies?.lungta?.level === 'Low'
                          ? theme.inauspicious + '20'
                          : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.lungtaText,
                      {
                        color:
                          personalForecast.energies?.lungta?.level === 'High'
                            ? theme.auspicious
                            : personalForecast.energies?.lungta?.level === 'Low'
                            ? theme.inauspicious
                            : theme.textSecondary,
                      },
                    ]}
                  >
                    Lungta: {personalForecast.energies?.lungta?.level ?? 'Neutral'}
                  </Text>
                </View>
              </View>
              <Text style={[styles.forecastSummary, { color: theme.textSecondary }]} numberOfLines={3}>
                {personalForecast.summary}
              </Text>
              <Pressable onPress={() => navigation.navigate('Astrology')}>
                <Text style={[styles.forecastLink, { color: theme.primary }]}>
                  Full reading →
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* Annual Mewa */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>ANNUAL ENERGY</Text>
          <View
            style={[
              styles.mewaCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <View style={[styles.mewaNumberBox, { backgroundColor: theme.primary }]}>
              <Text style={styles.mewaNumberText}>{dayData.annualMewa}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.mewaTitle, { color: theme.text }]}>
                {dayData.annualMewaData?.name ?? `Mewa ${dayData.annualMewa}`}
              </Text>
              <Text style={[styles.mewaDescription, { color: theme.textSecondary }]} numberOfLines={3}>
                {dayData.annualMewaData?.description ??
                  'The magic-square number governing this Tibetan year.'}
              </Text>
            </View>
          </View>
        </View>

        {/* Date converter shortcut */}
        <Pressable
          style={[styles.converterLink, { borderColor: theme.border }]}
          onPress={() => navigation.navigate('Settings', { screen: 'Converter' })}
        >
          <Text style={[styles.converterLinkText, { color: theme.primary }]}>
            Convert any date →
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl },

  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  appName: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  settingsBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIcon: { fontSize: 16 },

  gregorianDate: {
    fontSize: 13,
    marginBottom: spacing.md,
  },

  heroCard: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  heroBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  qualityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    gap: 5,
  },
  qualitySymbol: { fontSize: 13 },
  qualityLabel: { fontSize: 13, fontWeight: '700' },

  tsheLhaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flex: 1,
    flexWrap: 'wrap',
  },
  tsheLhaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    gap: 6,
  },
  tsheLhaTib: { fontSize: 13, fontWeight: '700' },
  tsheLhaEng: { fontSize: 13, fontWeight: '700' },
  tsheLhaDesc: { fontSize: 12, lineHeight: 17, marginTop: spacing.xs },

  ceremoniesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
    marginTop: spacing.xs,
  },
  ceremonyTag: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    gap: 5,
  },
  ceremonyTib: { fontSize: 12, fontWeight: '700' },
  ceremonyName: { fontSize: 11, fontWeight: '600' },

  heroCenter: {
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  heroBigNumber: {
    fontSize: 100,
    lineHeight: 118,
  },

  heroDateInfo: {
    alignItems: 'center',
    paddingBottom: spacing.md,
  },
  heroMonthDay: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  heroYear: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },

  divider: { height: 1, marginBottom: spacing.md },

  heroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lunarPhase: { fontSize: 15, fontWeight: '600' },
  meritTag: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  meritTagText: { fontSize: 12, fontWeight: '700' },
  multiplierFull: {
    fontSize: 12,
    marginTop: spacing.xs,
  },

  section: { marginTop: spacing.xl },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: spacing.sm,
  },

  upcomingList: { paddingBottom: 2 },
  upcomingCard: {
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.md,
    marginRight: spacing.sm,
    minWidth: 120,
    maxWidth: 160,
  },
  upcomingDate: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 5,
  },
  upcomingHoliday: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
  },

  mewaCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  mewaNumberBox: {
    width: 50,
    height: 50,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  mewaNumberText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },
  mewaTitle: { fontSize: 15, fontWeight: '700', marginBottom: 3 },
  mewaDescription: { fontSize: 12, lineHeight: 18 },

  converterLink: {
    marginTop: spacing.xl,
    borderTopWidth: 1,
    paddingTop: spacing.md,
    alignItems: 'center',
  },
  converterLinkText: { fontSize: 14, fontWeight: '700' },

  forecastCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  forecastHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  forecastAnimal: { fontSize: 14, fontWeight: '700' },
  lungtaTag: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  lungtaText: { fontSize: 12, fontWeight: '700' },
  forecastSummary: { fontSize: 13, lineHeight: 19, marginBottom: spacing.sm },
  forecastLink: { fontSize: 13, fontWeight: '700' },
});
