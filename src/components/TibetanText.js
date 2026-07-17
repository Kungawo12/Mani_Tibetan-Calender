/**
 * TibetanText
 *
 * Renders Tibetan script using Noto Serif Tibetan.
 *
 * Scope note: per product direction, Tibetan script is used ONLY for the
 * calendar day-number glyphs (the small Tibetan numeral shown in each day
 * cell / date header). Every other label in the app — month names, holiday
 * names, settings, etc. — is English. This component exists so that one
 * narrow use case renders correctly; it is not meant to be reached for
 * general Tibetan-language UI text.
 *
 * Tibetan numerals (0-9): ༠ ༡ ༢ ༣ ༤ ༥ ༦ ༧ ༨ ༩
 */
import React from 'react';
import { Text, StyleSheet } from 'react-native';

const TIBETAN_DIGITS = ['༠', '༡', '༢', '༣', '༤', '༥', '༦', '༧', '༨', '༩'];

/**
 * Convert an integer (e.g. a Tibetan calendar day number, 1-30) into
 * Tibetan numeral script.
 * @param {number} n
 * @returns {string}
 */
export function toTibetanNumeral(n) {
  return String(n)
    .split('')
    .map((ch) => (TIBETAN_DIGITS[Number(ch)] !== undefined ? TIBETAN_DIGITS[Number(ch)] : ch))
    .join('');
}

/**
 * Renders a calendar day number in Tibetan numeral script.
 * @param {{ day: number, style?: object, fontLoaded?: boolean }} props
 */
export default function TibetanText({ day, style, fontLoaded = true, bold = false }) {
  const numeral = toTibetanNumeral(day);
  return (
    <Text
      style={[
        styles.base,
        fontLoaded && {
          fontFamily: bold ? 'NotoSerifTibetan_700Bold' : 'NotoSerifTibetan_400Regular',
        },
        style,
      ]}
    >
      {numeral}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    fontSize: 14,
  },
});
