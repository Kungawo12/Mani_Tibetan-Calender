# མཎི་ · Mani Tibetan Calendar

A Tibetan lunar calendar app for the Tibetan and Himalayan diaspora — built with React Native + Expo.

Accurate Phugpa astronomical calculations, Jungtsi astrology, Men-Tsee-Khang day quality system, and major festivals across all four Buddhist schools and Bön.

---

## Features

### Calendar
- Converts between Gregorian and Tibetan lunar dates using the real Phugpa astronomical system
- Handles leap months, doubled days, and skipped days correctly
- Monthly grid view with Tibetan numerals in each cell
- Tap any day to see full detail — lunar phase, day quality, holidays, karma multiplier

### Day Quality (Men-Tsee-Khang Lo-Tho)
- **Tshe-lha 5-quality cycle** — the same system used in the printed Men-Tsee-Khang almanac:
  - རྒྱལ་ Triumphant (days 13–18) — most auspicious
  - དགའ་ Joy (days 1–6) and བཟང་ Excellence (days 7–12) — auspicious
  - རྒན་ Declining (days 19–24) — neutral
  - ནུབ་ Setting (days 25–30) — inauspicious
- **Ceremony markers**: Sojong (གསོ་སྦྱོང།), Guru Rinpoche Day (ཚེས་བཅུ།), Dakini Day (མཁའ་འགྲོ།), Full Moon (ཟླ་གང།), New Moon (ཟླ་གསར།), Protector Day (ཆོས་སྐྱོང།)
- Karma multiplier — days when merit is multiplied (×10, ×100, ×100 million)
- Lunar phase with moon emoji (🌑 🌒 🌓 🌔 🌕 🌖 🌗 🌘)

### Festivals & Observances
- Holiday database covering all four Tibetan Buddhist schools (Gelug, Nyingma, Kagyu, Sakya) + Bön
- Regional holidays for Tibet, Bhutan, Nepal, and Ladakh
- Tap any festival to see full history, origin, and practices
- Color-coded by school tradition
- Upcoming festivals strip on the Today screen

### Astrology (Jungtsi)
- 9 Mewa (magic square numbers) with annual cycle
- 8 Parkha (trigrams)
- 12 animal birth signs with element compatibility
- 5 life force energies: Sok, Lü, Wangthang, Lungta, La
- Enter your birth year in Settings to unlock personalized daily readings

### Personalization
- Choose your Buddhist school(s) — filters which holidays are highlighted
- Choose your region — adds local holidays on top of school calendar
- Enter birth year + gender for personal astrology forecast
- All preferences saved locally on device (no account required)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo SDK 56 |
| Navigation | React Navigation (bottom tabs + stack) |
| Tibetan font | Noto Serif Tibetan (`@expo-google-fonts/noto-serif-tibetan`) |
| Persistence | AsyncStorage (offline-first, no backend) |
| Calendar math | Custom Phugpa engine (`src/engine/tibetanCalendar.js`) |
| Astrology | Custom Jungtsi engine (`src/engine/astrology.js`) |
| Web support | `react-native-web` + `@expo/metro-runtime` |

---

## Project Structure

```
src/
├── engine/
│   ├── tibetanCalendar.js   # Phugpa lunar calendar math (Julian Day Numbers)
│   └── astrology.js         # Jungtsi: Mewa, Parkha, Tshe-lha, ceremony days
├── data/
│   └── holidays.js          # Holiday database — all schools + regions
├── calendar.js              # Public API — single entry point for all UI
├── hooks/
│   ├── useCalendar.js       # React wrapper around calendar.js
│   └── useSchools.js        # School, region, birth year preferences
├── navigation/
│   └── AppNavigator.js      # Bottom tabs + onboarding gate
├── screens/
│   ├── HomeScreen.js        # Today — big Tibetan date, day quality, upcoming
│   ├── CalendarScreen.js    # Month grid
│   ├── FestivalsScreen.js   # Full festival list with detail modal
│   ├── AstrologyScreen.js   # Personal Jungtsi forecast
│   ├── SettingsScreen.js    # School, region, birth year settings
│   └── ConverterScreen.js   # Gregorian ↔ Tibetan date converter
├── components/
│   ├── FestivalDetailModal.js  # Tap-to-expand festival history
│   ├── DayDetailSheet.js       # Day detail bottom sheet
│   ├── HolidayCard.js
│   ├── DayCell.js
│   ├── KarmaBadge.js
│   ├── TibetanText.js
│   └── SchoolPicker.js
└── theme/
    └── colors.js            # Light + dark theme, spacing, radius
```

---

## Getting Started

```bash
git clone https://github.com/Kungawo12/Mani_Tibetan-Calender.git
cd Mani_Tibetan-Calender

npm install

# Run on web (works in any browser)
npx expo start --web

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android
```

> **Expo SDK**: This project uses Expo SDK 56. If your Expo Go app is an older version, use the web build (`--web`) or the Expo development build.

---

## Calendar Accuracy

Tibetan dates are calculated using the **Phugpa astronomical system** (introduced 1447 CE), the standard system followed by the Dalai Lama's office and Men-Tsee-Khang. The engine uses Julian Day Numbers internally and correctly handles:

- Leap months (Zla-ba 'phel-ba) — an extra month inserted to keep the lunar calendar aligned with the solar year
- Doubled days (Tshes-'phel) — a lunar day repeated when the sun doesn't move enough
- Skipped days (Tshes-chad) — a lunar day omitted when the sun moves too fast

For important ceremonial dates, always confirm with your local monastery or a printed lo-tho (almanac), as small differences can occur.

---

## Coverage

| Tradition | Holidays |
|---|---|
| Gelug | Losar, Saga Dawa, Lhabab Duchen, Chokhor Duchen, Ngamcho Chenmo, Ganden Ngamcho... |
| Nyingma | Guru Rinpoche's birthday, Padmasambhava days, Nyingma Monlam... |
| Kagyu | Kagyu Monlam, Milarepa Puja, Karmapa's birthday... |
| Sakya | Sakya Losar, Khon Könchog Gyalpo day... |
| Bön | Bön Losar, Shenrab Miwo's birthday... |
| Bhutan | Punakha Dromche, Thimphu Tshechu, Blessed Rainy Day, National Day... |
| Nepal | Buddha Jayanti, Indra Jatra, Tibetan New Year (Nepal)... |
| Ladakh | Hemis Tsechu, Losar (Ladakh), Dosmoche Festival... |

---

## Roadmap

- [ ] iCal / Google Calendar export
- [ ] Festival detail pages with full historical content
- [ ] Zhag-ngan / Nyi-nag inauspicious day calculation (Men-Tsee-Khang formula)
- [ ] Push notifications for upcoming festivals
- [ ] Sacred site directory (Phase 3)
- [ ] Offline map integration (Phase 4)

---

## Acknowledgments

- **Men-Tsee-Khang** (མན་རྩིས་ཁང།) — Tibetan Medical and Astrological Institute, Dharamsala — for publishing the Lo-Tho and Jungtsi reference materials this app is based on
- **Dr. Alexander Berzin** / StudyBuddhism.com — for the detailed Tibetan astrology series
- **Svante Janson** — for the mathematical paper on Tibetan calendar calculations

---

## License

MIT — see [LICENSE](LICENSE)
