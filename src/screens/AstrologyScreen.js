/**
 * AstrologyScreen
 *
 * Lets the user enter their birth date + gender (required by the Jungtsi
 * system's Mewa/Parkha calculation) and see their birth chart plus this
 * year's personal forecast (life-force energies). Birth info is kept only
 * in local state for now — not persisted unless the user later wants that
 * in Settings.
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { light, dark, spacing, radius } from '../theme/colors';
import EnergyBar from '../components/EnergyBar';
import calendar from '../calendar';

export default function AstrologyScreen() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;

  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [gender, setGender] = useState('male');
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    const y = parseInt(birthYear, 10);
    const m = parseInt(birthMonth, 10);
    const d = parseInt(birthDay, 10);

    if (!y || !m || !d || m < 1 || m > 12 || d < 1 || d > 31) {
      setError('Enter a valid birth date (e.g. 1998 / 7 / 22).');
      setForecast(null);
      return;
    }
    setError('');

    const now = new Date();
    const currentTib = calendar.convertToTibetan(now.getFullYear(), now.getMonth() + 1, now.getDate());

    const result = calendar.getPersonalForecast(y, m, d, gender, currentTib.tibetanYear);
    setForecast(result);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.title, { color: theme.text }]}>Birth chart</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Enter your Gregorian birth date to see your Tibetan astrology chart
          and this year's personal forecast.
        </Text>

        <View style={styles.dateRow}>
          <Field label="Year" value={birthYear} onChangeText={setBirthYear} placeholder="1998" theme={theme} />
          <Field label="Month" value={birthMonth} onChangeText={setBirthMonth} placeholder="7" theme={theme} />
          <Field label="Day" value={birthDay} onChangeText={setBirthDay} placeholder="22" theme={theme} />
        </View>

        <View style={styles.genderRow}>
          <GenderButton label="Male" active={gender === 'male'} onPress={() => setGender('male')} theme={theme} />
          <GenderButton label="Female" active={gender === 'female'} onPress={() => setGender('female')} theme={theme} />
        </View>

        {error ? <Text style={[styles.error, { color: theme.error }]}>{error}</Text> : null}

        <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={handleCalculate}>
          <Text style={styles.buttonText}>Calculate chart</Text>
        </Pressable>

        {forecast && (
          <View style={styles.results}>
            <View style={[styles.chartCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.chartTitle, { color: theme.primary }]}>
                {forecast.chart.element} {forecast.chart.animal}
              </Text>
              <Text style={[styles.chartSubtitle, { color: theme.textSecondary }]}>
                Mewa {forecast.chart.mewa} ({forecast.chart.mewaData?.color}) · {forecast.chart.parkha} Parkha
              </Text>
              <Text style={[styles.chartSummary, { color: theme.text }]}>{forecast.chart.summary}</Text>

              <View style={[styles.divider, { backgroundColor: theme.divider }]} />

              <Row label="Allies" value={forecast.chart.allies?.join(', ')} theme={theme} />
              <Row label="Challenging match" value={forecast.chart.enemy} theme={theme} />
              <Row label="Favorable days" value={forecast.favorableDays?.join(', ') || '—'} theme={theme} />
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                This year ({forecast.currentYear.yearName})
              </Text>
              <Text style={[styles.sectionBody, { color: theme.textSecondary }]}>{forecast.summary}</Text>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Life-force energies</Text>
              <EnergyBar
                label={forecast.energies.lungta.name}
                level={forecast.energies.lungta.level}
                description={forecast.energies.lungta.description}
              />
              <EnergyBar
                label={forecast.energies.sok.name}
                level={forecast.energies.sok.level}
                description={forecast.energies.sok.description}
              />
              <EnergyBar
                label={forecast.energies.lu.name}
                level={forecast.energies.lu.level}
                description={forecast.energies.lu.description}
              />
              <EnergyBar
                label={forecast.energies.wangthang.name}
                level={forecast.energies.wangthang.level}
                description={forecast.energies.wangthang.description}
              />
              <EnergyBar
                label={forecast.energies.la.name}
                level={forecast.energies.la.level}
                description={forecast.energies.la.description}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({ label, value, onChangeText, placeholder, theme }) {
  return (
    <View style={styles.field}>
      <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>{label}</Text>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        keyboardType="number-pad"
        maxLength={4}
      />
    </View>
  );
}

function GenderButton({ label, active, onPress, theme }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.genderButton,
        {
          backgroundColor: active ? theme.primary : theme.surface,
          borderColor: active ? theme.primary : theme.border,
        },
      ]}
    >
      <Text style={[styles.genderButtonText, { color: active ? '#fff' : theme.text }]}>{label}</Text>
    </Pressable>
  );
}

function Row({ label, value, theme }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, { color: theme.textSecondary }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { fontSize: 24, fontWeight: '700', marginBottom: spacing.xs },
  subtitle: { fontSize: 13, lineHeight: 19, marginBottom: spacing.lg },
  dateRow: { flexDirection: 'row', gap: spacing.sm },
  field: { flex: 1 },
  fieldLabel: { fontSize: 12, fontWeight: '600', marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    fontSize: 15,
  },
  genderRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  genderButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  genderButtonText: { fontSize: 14, fontWeight: '600' },
  error: { fontSize: 12, marginTop: spacing.sm },
  button: {
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  results: { marginTop: spacing.xl },
  chartCard: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg },
  chartTitle: { fontSize: 22, fontWeight: '700' },
  chartSubtitle: { fontSize: 13, marginTop: 2, marginBottom: spacing.sm },
  chartSummary: { fontSize: 14, lineHeight: 20 },
  divider: { height: 1, marginVertical: spacing.md },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  rowLabel: { fontSize: 13, fontWeight: '600' },
  rowValue: { fontSize: 13, flex: 1, textAlign: 'right' },
  section: { marginTop: spacing.xl },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: spacing.sm },
  sectionBody: { fontSize: 13, lineHeight: 19 },
});
