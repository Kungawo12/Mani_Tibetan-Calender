/**
 * ConverterScreen
 *
 * Bidirectional date converter: Gregorian → Tibetan and Tibetan → Gregorian.
 * Reached from Settings or the "Convert any date" link on HomeScreen.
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
import calendar from '../calendar';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MODES = { G2T: 'gregorian-to-tibetan', T2G: 'tibetan-to-gregorian' };

export default function ConverterScreen() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;
  const [mode, setMode] = useState(MODES.G2T);

  const [gYear, setGYear] = useState(String(new Date().getFullYear()));
  const [gMonth, setGMonth] = useState(String(new Date().getMonth() + 1));
  const [gDay, setGDay] = useState(String(new Date().getDate()));

  const [tYear, setTYear] = useState('');
  const [tMonth, setTMonth] = useState('');
  const [tDay, setTDay] = useState('');
  const [tIsLeap, setTIsLeap] = useState(false);

  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleConvert = () => {
    setError('');
    try {
      if (mode === MODES.G2T) {
        const y = parseInt(gYear, 10), m = parseInt(gMonth, 10), d = parseInt(gDay, 10);
        if (!y || !m || !d) throw new Error('invalid');
        const tib = calendar.convertToTibetan(y, m, d);
        setResult({ type: 'tibetan', data: tib });
      } else {
        const y = parseInt(tYear, 10), m = parseInt(tMonth, 10), d = parseInt(tDay, 10);
        if (!y || !m || !d) throw new Error('invalid');
        const greg = calendar.convertToGregorian(y, m, d, tIsLeap);
        if (!greg) throw new Error('no match');
        setResult({ type: 'gregorian', data: greg });
      }
    } catch (e) {
      setError('Could not convert that date. Check the values and try again.');
      setResult(null);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.title, { color: theme.text }]}>Date converter</Text>

        <View style={styles.modeRow}>
          <ModeButton
            label="Gregorian → Tibetan"
            active={mode === MODES.G2T}
            onPress={() => { setMode(MODES.G2T); setResult(null); setError(''); }}
            theme={theme}
          />
          <ModeButton
            label="Tibetan → Gregorian"
            active={mode === MODES.T2G}
            onPress={() => { setMode(MODES.T2G); setResult(null); setError(''); }}
            theme={theme}
          />
        </View>

        {mode === MODES.G2T ? (
          <View style={styles.fieldRow}>
            <Field label="Year" value={gYear} onChangeText={setGYear} theme={theme} />
            <Field label="Month" value={gMonth} onChangeText={setGMonth} theme={theme} />
            <Field label="Day" value={gDay} onChangeText={setGDay} theme={theme} />
          </View>
        ) : (
          <>
            <View style={styles.fieldRow}>
              <Field label="Tib. Year" value={tYear} onChangeText={setTYear} placeholder="2152" theme={theme} />
              <Field label="Tib. Month" value={tMonth} onChangeText={setTMonth} placeholder="1" theme={theme} />
              <Field label="Tib. Day" value={tDay} onChangeText={setTDay} placeholder="1" theme={theme} />
            </View>
            <Pressable
              style={styles.leapRow}
              onPress={() => setTIsLeap(v => !v)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: tIsLeap }}
            >
              <View style={[styles.checkbox, { borderColor: theme.primary, backgroundColor: tIsLeap ? theme.primary : 'transparent' }]}>
                {tIsLeap && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={[styles.leapLabel, { color: theme.text }]}>Leap month (if the month repeats this year)</Text>
            </Pressable>
          </>
        )}

        {error ? <Text style={[styles.error, { color: theme.error }]}>{error}</Text> : null}

        <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={handleConvert}>
          <Text style={styles.buttonText}>Convert</Text>
        </Pressable>

        {result && result.type === 'tibetan' && (
          <View style={[styles.resultCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Tibetan date</Text>
            <Text style={[styles.resultValue, { color: theme.primary }]}>
              {result.data.monthName}, day {result.data.tibetanDay}
            </Text>
            <Text style={[styles.resultSub, { color: theme.text }]}>
              {result.data.yearName} Year · {result.data.tibetanYear}
              {result.data.rabjung ? ` · Rabjung ${result.data.rabjung}` : ''}
            </Text>
            {result.data.isLeapMonth && (
              <Text style={[styles.resultNote, { color: theme.textSecondary }]}>Leap month</Text>
            )}
          </View>
        )}

        {result && result.type === 'gregorian' && (
          <View style={[styles.resultCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.resultLabel, { color: theme.textSecondary }]}>Gregorian date</Text>
            <Text style={[styles.resultValue, { color: theme.primary }]}>
              {MONTH_NAMES[result.data.month - 1]} {result.data.day}, {result.data.year}
            </Text>
          </View>
        )}

        <Text style={[styles.disclaimer, { color: theme.textSecondary }]}>
          Conversions are calculated from the Tibetan Phugpa lunar calendar.
          For important religious or ceremonial dates, please confirm with
          your local monastery or a printed Tibetan calendar (lo-tho).
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function ModeButton({ label, active, onPress, theme }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.modeButton,
        { backgroundColor: active ? theme.primary : theme.surface, borderColor: active ? theme.primary : theme.border },
      ]}
    >
      <Text style={[styles.modeButtonText, { color: active ? '#fff' : theme.text }]}>{label}</Text>
    </Pressable>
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

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { fontSize: 22, fontWeight: '700', marginBottom: spacing.lg },
  modeRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
  modeButton: { flex: 1, borderWidth: 1, borderRadius: radius.md, paddingVertical: spacing.sm, alignItems: 'center' },
  modeButtonText: { fontSize: 12, fontWeight: '700', textAlign: 'center' },
  fieldRow: { flexDirection: 'row', gap: spacing.sm },
  field: { flex: 1 },
  fieldLabel: { fontSize: 12, fontWeight: '600', marginBottom: 4 },
  input: { borderWidth: 1, borderRadius: radius.md, paddingHorizontal: spacing.sm, paddingVertical: spacing.sm, fontSize: 15 },
  error: { fontSize: 12, marginTop: spacing.sm },
  button: { borderRadius: radius.lg, paddingVertical: spacing.md, alignItems: 'center', marginTop: spacing.lg },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  resultCard: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg, marginTop: spacing.xl },
  resultLabel: { fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: spacing.xs },
  resultValue: { fontSize: 20, fontWeight: '700' },
  resultSub: { fontSize: 14, marginTop: 4 },
  resultNote: { fontSize: 12, marginTop: spacing.sm, fontStyle: 'italic' },
  disclaimer: { fontSize: 12, lineHeight: 17, marginTop: spacing.xl, textAlign: 'center' },
  leapRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm, gap: spacing.sm },
  checkbox: { width: 20, height: 20, borderWidth: 2, borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  checkmark: { color: '#fff', fontSize: 12, fontWeight: '700' },
  leapLabel: { fontSize: 13, flex: 1 },
});
