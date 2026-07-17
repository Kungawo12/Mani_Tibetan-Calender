import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  useColorScheme,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { light, dark, spacing, radius } from '../theme/colors';
import { useSchools } from '../hooks/useSchools';
import SchoolPicker from '../components/SchoolPicker';
import calendar from '../calendar';

const REGIONS = calendar.getRegions();

// 12 Tibetan year animals in order
const YEAR_ANIMALS = [
  { id: 'mouse',   label: 'Mouse',   tib: 'བྱི་བ' },
  { id: 'ox',      label: 'Ox',      tib: 'གླང' },
  { id: 'tiger',   label: 'Tiger',   tib: 'སྟག' },
  { id: 'rabbit',  label: 'Rabbit',  tib: 'ཡོས' },
  { id: 'dragon',  label: 'Dragon',  tib: 'འབྲུག' },
  { id: 'snake',   label: 'Snake',   tib: 'སྦྲུལ' },
  { id: 'horse',   label: 'Horse',   tib: 'རྟ' },
  { id: 'sheep',   label: 'Sheep',   tib: 'ལུག' },
  { id: 'monkey',  label: 'Monkey',  tib: 'སྤྲེལ' },
  { id: 'bird',    label: 'Bird',    tib: 'བྱ' },
  { id: 'dog',     label: 'Dog',     tib: 'ཁྱི' },
  { id: 'pig',     label: 'Pig',     tib: 'ཕག' },
];

// Map birth year to animal (Tibetan year starts ~Feb-March)
function getAnimalForYear(year) {
  // Tibetan calendar epoch: 2027 = Fire Rabbit year (index 2 = rabbit... wait)
  // Mouse year 2020, 2008, 1996, 1984 → (year - 2008) % 12 = 0 for Mouse
  const idx = ((year - 2008) % 12 + 12) % 12;
  return YEAR_ANIMALS[idx];
}

function getAnimalIndex(year) {
  return ((year - 2008) % 12 + 12) % 12;
}

export default function SettingsScreen({ navigation }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;
  const { schools, setSchools, region, setRegion, birthYear, birthGender, setBirthYear } =
    useSchools();

  const [pendingSchools, setPendingSchools] = useState(schools);
  const [pendingRegion, setPendingRegion] = useState(region);
  const [pendingBirthYear, setPendingBirthYear] = useState(birthYear ? String(birthYear) : '');
  const [pendingGender, setPendingGender] = useState(birthGender || 'male');
  const [saved, setSaved] = useState(false);

  const toggle = (id) => {
    setSaved(false);
    setPendingSchools((prev) => {
      if (id === 'all') return prev.includes('all') ? [] : ['all'];
      const withoutAll = prev.filter((s) => s !== 'all');
      return withoutAll.includes(id)
        ? withoutAll.filter((s) => s !== id)
        : [...withoutAll, id];
    });
  };

  const handleSave = async () => {
    const finalSchools = pendingSchools.length > 0 ? pendingSchools : ['all'];
    await setSchools(finalSchools);
    await setRegion(pendingRegion);
    const yr = parseInt(pendingBirthYear, 10);
    await setBirthYear(isNaN(yr) ? null : yr, pendingGender);
    setSaved(true);
  };

  // Derived: what animal is the pending birth year?
  const birthYearNum = parseInt(pendingBirthYear, 10);
  const birthAnimal =
    pendingBirthYear.length === 4 && !isNaN(birthYearNum)
      ? getAnimalForYear(birthYearNum)
      : null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: theme.text }]}>Settings</Text>

        {/* Tradition */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Your tradition</Text>
          <Text style={[styles.sectionBody, { color: theme.textSecondary }]}>
            Which Buddhist school's holy days and practice days should be highlighted?
          </Text>
          <SchoolPicker selected={pendingSchools} onToggle={toggle} />
        </View>

        {/* Region */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Your region</Text>
          <Text style={[styles.sectionBody, { color: theme.textSecondary }]}>
            Adds regional holidays for your area on top of your tradition's calendar.
          </Text>
          <View style={styles.chipGrid}>
            {REGIONS.map((r) => {
              const active = pendingRegion === r.id;
              return (
                <Pressable
                  key={r.id}
                  onPress={() => { setPendingRegion(r.id); setSaved(false); }}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? theme.primary : theme.surface,
                      borderColor: active ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text style={[styles.chipLabel, { color: active ? '#fff' : theme.text }]}>
                    {r.name}
                  </Text>
                  {r.nameTib ? (
                    <Text
                      style={[styles.chipTib, { color: active ? 'rgba(255,255,255,0.75)' : theme.textSecondary }]}
                    >
                      {r.nameTib}
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
            <Pressable
              onPress={() => { setPendingRegion('all'); setSaved(false); }}
              style={[
                styles.chip,
                {
                  backgroundColor: pendingRegion === 'all' ? theme.primary : theme.surface,
                  borderColor: pendingRegion === 'all' ? theme.primary : theme.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipLabel,
                  { color: pendingRegion === 'all' ? '#fff' : theme.text },
                ]}
              >
                All / Diaspora
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Birth year / zodiac sign */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Your birth year (optional)</Text>
          <Text style={[styles.sectionBody, { color: theme.textSecondary }]}>
            Enter your birth year to unlock personalized auspicious day readings based on
            Tibetan astrology (Jungtsi). You can leave this blank or change it any time.
          </Text>

          <View style={styles.birthRow}>
            <View style={[styles.birthInput, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <TextInput
                value={pendingBirthYear}
                onChangeText={(t) => { setPendingBirthYear(t); setSaved(false); }}
                keyboardType="numeric"
                placeholder="e.g. 1994"
                placeholderTextColor={theme.textSecondary}
                maxLength={4}
                style={[styles.birthInputText, { color: theme.text }]}
              />
            </View>

            {birthAnimal && (
              <View style={[styles.animalTag, { backgroundColor: theme.primary + '18', borderColor: theme.primary + '50' }]}>
                <Text style={[styles.animalLabel, { color: theme.primary }]}>
                  {birthAnimal.label} · {birthAnimal.tib}
                </Text>
              </View>
            )}
          </View>

          {pendingBirthYear.length === 4 && !isNaN(birthYearNum) && (
            <View style={styles.genderRow}>
              {['male', 'female'].map((g) => (
                <Pressable
                  key={g}
                  onPress={() => { setPendingGender(g); setSaved(false); }}
                  style={[
                    styles.genderBtn,
                    {
                      backgroundColor: pendingGender === g ? theme.primary : theme.surface,
                      borderColor: pendingGender === g ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.genderBtnText,
                      { color: pendingGender === g ? '#fff' : theme.text },
                    ]}
                  >
                    {g.charAt(0).toUpperCase() + g.slice(1)}
                  </Text>
                </Pressable>
              ))}
              <Pressable
                onPress={() => { setPendingBirthYear(''); setSaved(false); }}
                style={styles.clearBtn}
              >
                <Text style={[styles.clearBtnText, { color: theme.textSecondary }]}>
                  Clear
                </Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Save button */}
        <Pressable
          style={[styles.saveButton, { backgroundColor: saved ? theme.auspicious : theme.primary }]}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>{saved ? '✓  Saved' : 'Save changes'}</Text>
        </Pressable>

        {/* Tools */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Tools</Text>
          <Pressable
            style={[styles.linkRow, { backgroundColor: theme.surface, borderColor: theme.border }]}
            onPress={() => navigation.navigate('Converter')}
          >
            <View>
              <Text style={[styles.linkText, { color: theme.text }]}>Date converter</Text>
              <Text style={[styles.linkSubtext, { color: theme.textSecondary }]}>
                Convert between Tibetan and Gregorian dates
              </Text>
            </View>
            <Text style={[styles.linkArrow, { color: theme.textSecondary }]}>›</Text>
          </Pressable>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>About the calendar</Text>
          <Text style={[styles.disclaimer, { color: theme.textSecondary }]}>
            Mani Tibetan Calendar calculates Tibetan lunar dates using the traditional Phugpa
            astronomical system. While we've checked results against published references,
            lunar calendar math is complex and small differences from your local monastery's
            printed lo-tho (calendar) can occur, especially around leap months. For important
            ceremonial dates, please confirm with your monastery or a printed lo-tho.
          </Text>
        </View>

        <View style={[styles.section, styles.aboutMani]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>About Mani</Text>
          <Text style={[styles.disclaimer, { color: theme.textSecondary }]}>
            Mani (མཎི་ — "jewel") brings the Tibetan lunar calendar, Jungtsi astrology, and
            major holidays to Tibetan and Himalayan communities everywhere, built to be
            accurate, respectful, and easy to use offline.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { fontSize: 26, fontWeight: '800', marginBottom: spacing.lg },

  section: { marginBottom: spacing.xl },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: spacing.xs },
  sectionBody: { fontSize: 13, lineHeight: 19, marginBottom: spacing.md },

  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    minWidth: 80,
  },
  chipLabel: { fontSize: 13, fontWeight: '700' },
  chipTib: { fontSize: 11, marginTop: 2 },

  birthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  birthInput: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    width: 100,
  },
  birthInputText: {
    fontSize: 16,
    fontWeight: '600',
  },
  animalTag: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  animalLabel: { fontSize: 13, fontWeight: '700' },
  genderRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  genderBtn: {
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  genderBtnText: { fontSize: 13, fontWeight: '700' },
  clearBtn: { marginLeft: 'auto' },
  clearBtnText: { fontSize: 13 },

  saveButton: {
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  saveButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  linkText: { fontSize: 14, fontWeight: '600' },
  linkSubtext: { fontSize: 12, marginTop: 2 },
  linkArrow: { fontSize: 22 },
  disclaimer: { fontSize: 12, lineHeight: 18 },
  aboutMani: { marginBottom: 0 },
});
