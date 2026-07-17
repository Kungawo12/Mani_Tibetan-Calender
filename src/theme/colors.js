/**
 * Mani Tibetan Calendar — Theme
 *
 * Visual direction: clean, modern, respectful of the tradition.
 * Not kitschy or over-decorated.
 *
 * Primary accent: deep burgundy (#8B1A1A)
 * Holy day accent: warm gold (#D4AF37)
 * Backgrounds: clean white / off-white (light), deep charcoal (dark)
 */

const light = {
  mode: 'light',

  // Backgrounds
  background: '#FAF8F5',
  surface: '#FFFFFF',
  surfaceAlt: '#F2EDE6',

  // Text
  text: '#1C1C1C',
  textSecondary: '#6B6258',
  textInverse: '#FFFFFF',

  // Brand
  primary: '#8B1A1A',      // burgundy — main accent
  primaryLight: '#B0453F',
  primaryDark: '#5E0F0F',

  gold: '#D4AF37',         // holy days
  goldLight: '#E8CE7A',
  goldDark: '#9C7E1F',

  // Day quality colors (calendar grid)
  holy: '#D4AF37',         // gold
  auspicious: '#3C8C5C',   // green
  inauspicious: '#A8392F', // red
  neutral: '#D8D2C7',      // warm gray/white

  // UI chrome
  border: '#E5DFD3',
  divider: '#ECE6DA',
  shadow: 'rgba(0,0,0,0.08)',

  // Status / misc
  success: '#3C8C5C',
  warning: '#C98A1A',
  error: '#A8392F',

  tabBarActive: '#8B1A1A',
  tabBarInactive: '#A39B8E',
  tabBarBackground: '#FFFFFF',
};

const dark = {
  mode: 'dark',

  background: '#15120F',
  surface: '#1F1B17',
  surfaceAlt: '#2A2520',

  text: '#F2EDE6',
  textSecondary: '#B3A99B',
  textInverse: '#1C1C1C',

  primary: '#C2453F',
  primaryLight: '#D97A72',
  primaryDark: '#8B1A1A',

  gold: '#E8CE7A',
  goldLight: '#F2DFA0',
  goldDark: '#B89A45',

  holy: '#E8CE7A',
  auspicious: '#5BAE80',
  inauspicious: '#C2554A',
  neutral: '#3A352E',

  border: '#3A352E',
  divider: '#2A2520',
  shadow: 'rgba(0,0,0,0.4)',

  success: '#5BAE80',
  warning: '#D9A23B',
  error: '#C2554A',

  tabBarActive: '#E8CE7A',
  tabBarInactive: '#6B6258',
  tabBarBackground: '#1F1B17',
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999,
};

const typography = {
  // English text — system font
  fontFamily: undefined, // use platform default (San Francisco / Roboto)
  fontFamilyTibetan: 'NotoSerifTibetan_400Regular',
  fontFamilyTibetanBold: 'NotoSerifTibetan_700Bold',

  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    display: 40,
  },
};

function getQualityColor(quality, theme) {
  switch (quality) {
    case 'holy':
      return theme.holy;
    case 'auspicious':
      return theme.auspicious;
    case 'inauspicious':
      return theme.inauspicious;
    default:
      return theme.neutral;
  }
}

function getQualitySymbol(quality) {
  switch (quality) {
    case 'holy':
      return '★';
    case 'auspicious':
      return '✦';
    case 'inauspicious':
      return '✗';
    default:
      return '·';
  }
}

module.exports = {
  light,
  dark,
  spacing,
  radius,
  typography,
  getQualityColor,
  getQualitySymbol,
};
