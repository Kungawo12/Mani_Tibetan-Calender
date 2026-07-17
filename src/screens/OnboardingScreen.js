/**
 * OnboardingScreen
 *
 * First-run screen: explains the app, lets the user pick their Buddhist
 * tradition(s) and home region so the calendar can personalize which
 * holy/practice days and regional holidays get highlighted.
 * Selections are saved to AsyncStorage via useSchools().
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { light, dark, spacing, radius } from '../theme/colors';
import SchoolPicker from '../components/SchoolPicker';
import { useSchools } from '../hooks/useSchools';
import calendar from '../calendar';

const REGIONS = calendar.getRegions();

export default function OnboardingScreen({ navigation, completeOnboarding: propComplete }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;
  const { completeOnboarding: hookComplete } = useSchools();
  // Use the prop version when available (passed from AppNavigator so the
  // state update happens in the navigator's hook instance, which is what
  // controls whether Onboarding or Main is shown).
  const completeOnboarding = propComplete || hookComplete;

  const [selectedSchools, setSelectedSchools] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState('all');

  const toggleSchool = (id) => {
    setSelectedSchools((prev) => {
      if (id === 'all') return prev.includes('all') ? [] : ['all'];
      const withoutAll = prev.filter((s) => s !== 'all');
      return withoutAll.includes(id)
        ? withoutAll.filter((s) => s !== id)
        : [...withoutAll, id];
    });
  };

  const handleContinue = () => {
    const finalSchools = selectedSchools.length > 0 ? selectedSchools : ['all'];
    completeOnboarding(finalSchools, selectedRegion);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>

        <Text style={[styles.title, { color: theme.primary }]}>Mani</Text>
        <Text style={[styles.subtitle, { color: theme.text }]}>
          A Tibetan lunar calendar, personalized to your tradition
        </Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          Mani Tibetan Calendar tracks the Tibetan calendar — holy days, practice days, and
          astrology — and tailors what's highlighted to the Buddhist school
          you follow. Pick one or more traditions below, or choose
          Non-sectarian to see everything.
        </Text>

        {/* ── School selection ─────────────────────────────────────── */}
        <Text style={[styles.sectionLabel, { color: theme.text }]}>Your tradition</Text>
        <SchoolPicker selected={selectedSchools} onToggle={toggleSchool} />

        {/* ── Region selection ─────────────────────────────────────── */}
        <Text style={[styles.sectionLabel, { color: theme.text }]}>Your region</Text>
        <Text style={[styles.sectionHint, { color: theme.textSecondary }]}>
          Adds regional holidays specific to your area — Bhutanese tsechus,
          Ladakhi Losar, Nepali festivals, and more.
        </Text>
        <View style={styles.regionGrid}>
          {REGIONS.map((r) => {
            const active = selectedRegion === r.id;
            return (
              <Pressable
                key={r.id}
                onPress={() => setSelectedRegion(r.id)}
                style={[
                  styles.regionChip,
                  {
                    backgroundColor: active ? theme.primary : theme.surface,
                    borderColor: active ? theme.primary : theme.border,
                  },
                ]}
              >
                <Text style={[styles.regionChipText, { color: active ? '#fff' : theme.text }]}>
                  {r.name}
                </Text>
                {r.nameTib ? (
                  <Text style={[styles.regionChipTib, { color: active ? 'rgba(255,255,255,0.8)' : theme.textSecondary }]}>
                    {r.nameTib}
                  </Text>
                ) : null}
              </Pressable>
            );
          })}
          {/* "All / Diaspora" option */}
          <Pressable
            onPress={() => setSelectedRegion('all')}
            style={[
              styles.regionChip,
              {
                backgroundColor: selectedRegion === 'all' ? theme.primary : theme.surface,
                borderColor: selectedRegion === 'all' ? theme.primary : theme.border,
              },
            ]}
          >
            <Text style={[styles.regionChipText, { color: selectedRegion === 'all' ? '#fff' : theme.text }]}>
              All / Diaspora
            </Text>
          </Pressable>
        </View>

        <Text style={[styles.hint, { color: theme.textSecondary }]}>
          You can change both of these anytime in Settings.
        </Text>

      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleContinue}
          style={[styles.button, { backgroundColor: theme.primary }]}
        >
          <Text style={styles.buttonText}>
            {selectedSchools.length > 0 ? 'Continue' : 'Skip — show everything'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl, flexGrow: 1 },
  title: { fontSize: 36, fontWeight: '700', marginTop: spacing.md },
  subtitle: { fontSize: 18, fontWeight: '600', marginTop: spacing.sm, marginBottom: spacing.md },
  body: { fontSize: 14, lineHeight: 21, marginBottom: spacing.lg },
  sectionLabel: { fontSize: 15, fontWeight: '700', marginBottom: spacing.sm, marginTop: spacing.md },
  sectionHint: { fontSize: 13, lineHeight: 18, marginBottom: spacing.md },
  regionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  regionChip: {
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    minWidth: 90,
  },
  regionChipText: { fontSize: 13, fontWeight: '700' },
  regionChipTib: { fontSize: 11, marginTop: 2 },
  hint: { fontSize: 12, textAlign: 'center', marginTop: spacing.lg },
  footer: { padding: spacing.lg },
  button: { borderRadius: radius.lg, paddingVertical: spacing.md, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
