# Mani Tibetan Calendar — Architecture

## What this document is for

This document explains how every part of this app works, **why** each piece was built the way it was, and what to do when something breaks or needs to change. Read this before touching any code. If you change something important, update this document so future-you has accurate information.

---

## What the app does

Mani Tibetan Calendar converts Gregorian dates to Tibetan dates, shows Tibetan Buddhist holidays filtered by your school and region, displays auspicious/inauspicious day quality ratings, and generates personal astrology forecasts — all computed locally on your phone with no internet required (except the optional Google Calendar export).

The hardest technical problem is date conversion: Tibetan years sometimes have 13 months, some days appear twice, and some days are skipped entirely. Getting this wrong breaks the one thing the app exists to do, so the math has to be correct.

---

## Tech stack — what we use and why

| Technology | What it is | Why we chose it |
|---|---|---|
| **React Native** | JavaScript framework for mobile apps | One codebase that works on both iPhone and Android. |
| **Expo (SDK ~56)** | Toolkit built on top of React Native | Handles the hard parts of mobile builds: fonts, file system, camera, storage, etc. without needing Xcode for most tasks. |
| **React Navigation** | Screen routing library | Standard, well-supported. Bottom tabs + stack navigator matches our screen structure exactly. |
| **AsyncStorage** | Local key-value storage on the device | Saves the user's school preference and onboarding state. Simple, offline, reliable. |
| **Noto Serif Tibetan** | Tibetan script font (via Expo Google Fonts) | The only font that reliably renders Tibetan Unicode on both iOS and Android. Without it, Tibetan text shows as boxes. |
| **expo-file-system / expo-sharing** | File creation and the system share sheet | Used to generate and share the `.ics` calendar export file. |
| **expo-auth-session** | OAuth 2.0 login flows | Handles Google Calendar OAuth (PKCE flow) without needing a backend server. |

### Why no backend?

This was a deliberate choice:

1. **The app works offline.** Tibetan communities exist in places with unreliable internet (rural India, Nepal, remote diaspora areas). An app that needs a server to show today's date fails those users.
2. **Calendar math is deterministic.** Given any date, the Tibetan equivalent is always the same. You do not need a server to compute it — a phone can do it.
3. **Nothing to maintain or pay for.** No server means no downtime, no hosting bills, no API keys to rotate.

The only exception is Google Calendar export, which calls Google's API.

---

## Folder structure

```
lhotho/                             ← project root (folder is named "lhotho"; app name is "Mani Tibetan Calendar")
│
├── app.json                        ← Expo config: app name, slug, icon paths, platform settings
├── package.json                    ← lists all dependencies; defines "expo start" / "expo start --ios" commands
├── index.js                        ← React Native entry point: loads App.js and registers it with the native runtime
├── App.js                          ← Root component: loads fonts, shows splash screen, then renders AppNavigator
├── assets/                         ← App icons and splash screen images
│
├── src/
│   ├── engine/
│   │   ├── tibetanCalendar.js      ← THE CORE. All Tibetan date math. Never import this directly from screens.
│   │   └── astrology.js            ← Jungtsi elemental astrology (Mewa, Parkha, life energies)
│   │
│   ├── data/
│   │   └── holidays.js             ← Holiday/festival database (static data — Tibetan + Gregorian dates)
│   │
│   ├── calendar.js                 ← PUBLIC API. The ONLY file screens are allowed to import from.
│   │
│   ├── hooks/
│   │   ├── useCalendar.js          ← React hook: wraps calendar.js in React state for screens
│   │   └── useSchools.js           ← React hook: manages school/region preferences + onboarding state
│   │
│   ├── components/                 ← Reusable UI pieces used by multiple screens
│   │   ├── TibetanText.js          ← Text component that applies the Tibetan font
│   │   ├── DayCell.js              ← One day square in the calendar grid
│   │   ├── DayDetailSheet.js       ← Bottom sheet shown when tapping a calendar day
│   │   ├── EnergyBar.js            ← Visual bar for life energy levels (Astrology screen)
│   │   ├── HolidayCard.js          ← Card showing one holiday/festival
│   │   ├── KarmaBadge.js           ← Badge showing the karma multiplier (×10, ×100, etc.)
│   │   └── SchoolPicker.js         ← Buttons for selecting Buddhist school(s)
│   │
│   ├── screens/                    ← One file per full screen
│   │   ├── HomeScreen.js           ← "Today" tab: today's date, quality, upcoming festivals
│   │   ├── CalendarScreen.js       ← "Calendar" tab: monthly grid view
│   │   ├── AstrologyScreen.js      ← "Astrology" tab: personal Jungtsi forecast
│   │   ├── FestivalsScreen.js      ← "Festivals" tab: filterable list of all holidays this year
│   │   ├── FestivalDetailScreen.js ← Festival detail: history, origin, practices (added in TICKET-09)
│   │   ├── ConverterScreen.js      ← Date converter (reached from Settings)
│   │   ├── SettingsScreen.js       ← School/region picker, calendar export, about
│   │   └── OnboardingScreen.js     ← First-run screen (shown only once)
│   │
│   ├── navigation/
│   │   └── AppNavigator.js         ← All navigation config: tabs, stacks, which screen shows first
│   │
│   └── theme/
│       └── colors.js               ← Design tokens: colors, spacing, font sizes, border radius
│
└── tests/
    └── engine.test.js              ← Tests for tibetanCalendar.js. Run with: node tests/engine.test.js
```

### The one rule about imports

**Screens only import from `src/calendar.js`.** Never from `src/engine/` or `src/data/` directly.

Why: if screens imported directly from the engine and you later fixed a bug there, you'd need to check every screen for breakage. With `calendar.js` as the single import point, you fix the engine once and every screen gets it automatically.

---

## How the app starts (the startup sequence)

1. **`index.js`** — React Native's actual entry point. Registers `App.js` with the native runtime. You will almost never need to touch this file.

2. **`App.js`** — Loads the Noto Serif Tibetan font using `useFonts`. Shows the splash screen while loading. Once the font is ready, renders `AppNavigator`.

3. **`AppNavigator.js`** — Reads `useSchools().hasOnboarded` from AsyncStorage. If `false` → shows `OnboardingScreen`. If `true` → shows the bottom tabs. When `completeOnboarding()` is called from Onboarding, AsyncStorage updates, `hasOnboarded` becomes `true`, and React Navigation automatically switches to the main app without any manual `navigate()` call.

4. **Screens** → use `useCalendar` hook → calls `calendar.js` → calls the engine.

---

## The calendar engine — the hardest part

`src/engine/tibetanCalendar.js` is the heart of the entire app. If you need to debug a wrong date, maintain the engine, or understand why a date looks off, read this section carefully.

### Why Tibetan dates are harder than Gregorian dates

The Gregorian calendar is solar — it tracks the sun. 12 months, fixed lengths, done.

The Tibetan calendar is **lunar** — it tracks the moon's phases. A lunar month is the time from one new moon to the next (about 29.5 days). This creates three complications that make the math non-trivial:

**1. Leap months.**
A lunar year (12 moon cycles ≈ 354 days) is about 11 days shorter than a solar year. If you never correct for this, Losar (New Year) would drift backward through the seasons — arriving in winter one century, summer the next. To prevent drift, roughly 7 times every 19 years an extra "leap" month is inserted. So some Tibetan years have 12 months and some have 13. The old version of this engine ignored this and assumed 12 months every year. That causes the date to be wrong, often by a whole month, for years after a leap month.

**2. Doubled days.**
The moon doesn't move at constant speed — it moves faster when close to Earth (perigee) and slower when far away (apogee). When the moon is moving fast, a "lunar day" (1/30th of a lunar month) can be so short that it begins and ends within the same calendar day. When this happens, that day number appears twice on the calendar. Both calendar days are given the same Tibetan day number.

**3. Skipped days.**
The opposite of a doubled day. When the moon is moving slowly, a lunar day can span more than 24 hours — crossing two calendar day boundaries. When this happens, one Tibetan day number simply never gets a calendar day. It is "skipped."

These are not glitches. They are real features of the Phugpa system used officially by Men-Tsee-Khang and the Dalai Lama's administration.

### Julian Day Number (JD) — the internal currency

Before the math makes sense, you need to understand JD. A **Julian Day Number** is simply a count of days since a fixed starting point (January 1, 4713 BCE noon). Today's JD is around 2,460,800.

We use JD internally because:
- Arithmetic on dates becomes plain integer addition/subtraction
- The Phugpa epoch constants are defined in JD
- It is the universal currency of astronomical calculation

You never see JD on screen — it is purely internal scaffolding.

### The Phugpa epoch approach

Instead of tracking "year + month" (which breaks when leap months exist), the Phugpa system tracks:

- **n** — the total number of lunar months elapsed since a fixed epoch (E806: Tibetan year 806, month 3)
- **d** — the lunar day within month n (1–30)

Given (n, d), you derive everything else — which Tibetan year, which month, whether it's a leap month — from formulas. No assumption about 12 months per year is needed.

Source: Svante Janson, "Tibetan Calendar Mathematics" (2007, arXiv:1401.6285). Also verified against Gantumur (2026, arXiv:2604.01233).

### The constants

```js
M0 = 2015501 + 4783/5656   // Julian Day of epoch (n=0, d=0)
M1 = 167025/5656            // Mean length of one lunar month in days (≈ 29.5306)
```

These two numbers are the foundation. Everything else is built on them.

### Step 1 — Mean date

`meanDate(d, n)` answers: *"If the moon moved at perfectly constant speed, what calendar day (JD) would lunar day d of month n fall on?"*

```
meanDate(d, n) = M0 + n × M1 + d × (M1/30)
```

This is the epoch + months elapsed + days into the current month. Simple multiplication.

It is called "mean" because it assumes constant speed — a useful approximation but off by up to a day.

### Step 2 — True date (the correction)

`trueDate(d, n)` takes the mean date and adds corrections for the moon's actual non-constant speed and the sun's actual position:

```
trueDate(d, n) = meanDate(d, n) + moonCorrection/60 - sunCorrection/60
```

`moonTab(u)` and `sunTab(v)` are the correction tables. The historical Phugpa tables use short lookup tables with linear interpolation. Both Janson (2007) and Gantumur (2026) confirm these tables closely approximate a sine curve. We use the sine approximation. This has been verified to produce the correct Losar dates for 2024, 2025, and 2027 — accurate enough for a calendar app.

### Step 3 — Intercalation (n → Tibetan year + month)

`tibetanYearMonthFromN(n)` converts the raw month-count n into (Tibetan year, Tibetan month, isLeapMonth).

The key is the relation: **67 lunar months = 65 solar months**. In other words, every 67 lunar months, exactly 2 are leap months. The formula:

```js
const x = Math.ceil((65 * n + BETA) / 67);
```

The remainder of `(65*n + BETA) ÷ 67` tells you if this is a leap month: remainder 1 or 2 → leap month; any other → regular month.

`BETA = 123` is specific to the E806 epoch. `YEAR_OFFSET = 933` aligns the year numbering — calibrated against three published Losar dates (2024, 2025, 2027) and verified to hold correctly across a year boundary that includes an actual leap month.

### Step 4 — Gregorian → Tibetan (forward direction)

`gregorianToTibetan(year, month, day)`:
1. Convert Gregorian date to JD
2. Estimate which n this JD falls in (from mean motion)
3. Check all (n, d) pairs in a ±1 month window (90 checks)
4. Find which have `floor(trueDate(d, n)) === jd`
5. Interpret the result:
   - **1 match** → normal day
   - **2 matches** → skipped day (show the later d; the earlier d never gets its own calendar day)
   - **0 matches** → doubled day (repeat yesterday's d; set `isDoubledDay = true`)

Note: d never runs to 0. Day 0 of month n is the same moment as day 30 of month n−1. Scanning d=1..30 across n−1, n, n+1 already covers that moment under its correct identity.

### Step 5 — Tibetan → Gregorian (reverse direction)

`tibetanToGregorian(tibYear, tibMonth, tibDay, isLeapMonth)`:
1. Estimate Gregorian year: `tibetanYear − 127 ≈ Gregorian year`
2. Scan a 415-day window, calling `jdToTibetan` on each candidate JD
3. Stop when result matches (year, month, day, AND `isLeapMonth`)

**The `isLeapMonth` parameter is critical.** In a year with a leap month, both the regular and leap versions of that month share the same month number. Without this parameter the search cannot tell them apart and silently returns the wrong date. This is the bug fixed in TICKET-01.

### Year names: the 60-year Rabjung cycle

Tibetan years are named by combining an animal (12-year cycle) with an element (10-year cycle). The combination repeats every 60 years.

The animal and element index offsets are solved **independently** against 4 verified reference years:

| Tibetan year | Gregorian year | Name |
|---|---|---|
| 2151 | 2024 | Wood Dragon |
| 2152 | 2025 | Wood Snake |
| 2153 | 2026 | Fire Horse |
| 2154 | 2027 | Fire Sheep |

```js
animalIdx  = (yearInCycle - 1 + 5) % 12   // offset 5
elementIdx = (yearInCycle - 1 + 6) % 10   // offset 6
```

**Why this matters:** A previous version used a single offset for both cycles, solved against only one year. It matched that year by coincidence but gave wrong names for all others. Always verify cycle offsets against multiple reference points — never just one.

---

## The astrology engine (`src/engine/astrology.js`)

Implements the Jungtsi (elemental astrology) system, sourced from Men-Tsee-Khang publications and Namkhai Norbu's "Drung, Deu and Bon."

**Mewa** — a number 1–9 from the magic square pattern. Your birth Mewa is determined by Tibetan birth year. Each number has a color, element, direction, and quality. The annual Mewa shifts each year. The interaction between birth Mewa and annual Mewa drives the personal forecast.

**Parkha** — one of 8 trigrams (derived from the I Ching system), determined by birth year and gender.

**Five life energies (Sok, Lü, Wangthang, Lungta, La)** — each has a strength level and a relationship with the current year's element. These feed into the forecast summary text.

This module only consumes `tibetanYear` values from the date engine. It does no date math of its own.

---

## The holiday database (`src/data/holidays.js`)

A static JavaScript array. Each entry is a plain object:

```js
{
  id:             'saga_dawa_duchen',         // unique string identifier
  name:           'Saga Dawa Düchen',         // English name
  nameTib:        'ས་ག་ཟླ་བའི་དུས་ཆེན',     // Tibetan script name

  // For Tibetan-calendar holidays (most of them):
  month:          4,                          // Tibetan lunar month (1–12)
  day:            15,                         // Tibetan lunar day (1–30)
  duration:       1,                          // how many days (optional)
  monthlyRecurrence: false,                   // true = repeats every month on this day

  // For Gregorian-fixed holidays (e.g. March 10):
  gregorianMonth: 3,
  gregorianDay:   10,

  schools:        ['all'],                    // which traditions observe this
  regions:        ['all'],                    // which geographic regions observe this
  type:           'duchen',                   // duchen | losar | practice | political | cultural | fasting
  multiplier:     10000000,                   // karma multiplier per Tibetan Buddhist belief
  description:    'Full text of history...',  // 150–300 words of educational content
  practices:      ['All-day meditation', ...] // what is traditionally done
}
```

### Why static data?

Holiday dates are defined by Tibetan month/day — they recur at the same Tibetan date every year. Since our engine converts any Tibetan date to Gregorian at runtime, we don't need to hardcode the Gregorian date for each year. We store the Tibetan date once; the engine computes the Gregorian equivalent whenever needed.

Exception: Gregorian-fixed holidays (March 10 Uprising Day, July 6 Birthday) — stored as `gregorianMonth`/`gregorianDay` because they are defined by the Gregorian calendar, not the Tibetan one.

### The `regions` field

Each holiday has a `regions` array: `['all']` for universal holidays, or `['bhutan']`, `['ladakh']`, `['nepal']` for region-specific ones. The `getHolidaysForDay()` function filters by both `schools` AND `regions` — a user sees a holiday if it matches their school **or** their region.

### Filtering functions

```
getHolidaysForDay(month, day, schools, regions)  → holidays for a specific Tibetan date
getGregorianHolidaysForDay(gMonth, gDay)          → fixed Gregorian holidays for a date
getAllHolidaysForSchools(schools, regions)         → all holidays matching preferences
getKarmaMultiplier(month, day, schools)           → highest multiplier for a day
```

---

## The public API layer (`src/calendar.js`)

The bridge between math and UI. Combines the engine, astrology, and holidays into one clean interface.

```
getDay(gYear, gMonth, gDay, schools, regions)           → full DayData for one calendar day
getMonth(gYear, gMonth, schools, regions)                → DayData[] for every day in a month
convertToTibetan(year, month, day)                       → Tibetan date from Gregorian
convertToGregorian(tibYear, tibMonth, tibDay, isLeapMonth) → Gregorian date from Tibetan
getPersonalForecast(birthYear, birthMonth, birthDay, gender, currentTibetanYear)
getSchools()                                             → list of school options for UI
formatMultiplier(n)                                      → "×10 million" display string
```

`getDay` is the workhorse: it calls the date engine, the astrology engine, the holiday filter, computes the karma multiplier from all sources (taking the max), and returns one unified object that screens render directly.

---

## React hooks (`src/hooks/`)

Hooks are the React pattern for sharing stateful logic between components.

### `useSchools.js`

Manages:
- **Selected schools** — stored in AsyncStorage under `mani.selectedSchools`
- **Selected region** — stored under `mani.selectedRegion`
- **Onboarding state** — stored under `mani.hasOnboarded`
- `completeOnboarding(schools, region)` — saves both preferences + sets `hasOnboarded = true`, which triggers the navigation tree to switch from Onboarding to the main app

**Important:** If you rename the AsyncStorage keys, existing users will lose their preferences on next open (they'll see onboarding again). Don't rename them without writing a migration that reads the old key and writes the new one.

### `useCalendar.js`

Wraps `calendar.js` in React state. Handles loading states and provides data to screens so they don't need to manage async details themselves.

---

## Navigation (`src/navigation/AppNavigator.js`)

```
Root Stack Navigator
  │
  ├── OnboardingScreen      (shown when hasOnboarded === false)
  │
  └── Main Bottom Tab Navigator   (shown when hasOnboarded === true)
        │
        ├── Today          → HomeScreen
        ├── Calendar       → CalendarScreen
        ├── Festivals      → Stack Navigator
        │                       ├── FestivalsScreen
        │                       └── FestivalDetailScreen   (navigate on tap)
        ├── Astrology      → AstrologyScreen
        └── Settings       → Stack Navigator
                                ├── SettingsScreen
                                └── ConverterScreen        (navigate from Settings)
```

The root stack switches between Onboarding and Main automatically when `hasOnboarded` changes in AsyncStorage. You do not call `navigate('Main')` manually — React Navigation re-renders when the hook's state updates.

---

## Theme (`src/theme/colors.js`)

All colors, spacing, and radius values are defined here. Screens pick the active palette with `useColorScheme()`:

```js
const theme = useColorScheme() === 'dark' ? dark : light;
```

**Never hardcode colors or spacing values in screen files.** Always use theme tokens:

```
theme.primary          → brand color (buttons, titles, key UI elements)
theme.text             → primary text
theme.textSecondary    → muted/secondary text
theme.background       → screen background
theme.surface          → card/sheet background
theme.border           → dividers and borders
theme.error            → error state

spacing.xs / sm / md / lg / xl / xxl   → spacing scale
radius.sm / md / lg                    → border radius scale
```

---

## Testing

Run: `node tests/engine.test.js`

Tests verify the calendar engine against real published dates. **Run these tests after any change to `tibetanCalendar.js`.**

**Ground-truth reference dates (these must always be correct):**

| Event | Gregorian date | Tibetan date |
|---|---|---|
| Losar 2024 | February 10, 2024 | Tibetan year 2151, month 1, day 1 |
| Losar 2025 | February 28, 2025 | Tibetan year 2152, month 1, day 1 |
| Losar 2027 | February 7, 2027 | Tibetan year 2154, month 1, day 1 |
| Saga Dawa Düchen 2024 | June 22, 2024 | Tibetan year 2151, month 4, day 15 |

If any of these are wrong after a change, stop and fix the engine before shipping.

---

## Known issues (open bugs)

| ID | Description | File | Status |
|---|---|---|---|
| BUG-01 | `tibetanToGregorian()` could not distinguish leap month from regular month with same number | `tibetanCalendar.js`, `ConverterScreen.js` | **Fixed — TICKET-01** |
| BUG-02 | Back-to-back doubled days not fully guarded — `jdToTibetan`'s 0-match fallback only looks 1 day back | `tibetanCalendar.js` | Open — not observed in multi-year scan, but theoretically possible |
| BUG-03 | Stale comment referencing deleted `interpolateCorrection` function | `tibetanCalendar.js` | **Fixed — TICKET-02** |

---

## How to do common maintenance tasks

### Add a new holiday

1. Open `src/data/holidays.js`
2. Add an object to the `HOLIDAYS` array (copy an existing one as a template)
3. Use `month`/`day` for Tibetan-calendar holidays, `gregorianMonth`/`gregorianDay` for fixed Gregorian ones
4. Set `schools` and `regions` arrays appropriately (`['all']` = everyone sees it)
5. Write the `description` field — 150–300 words of accurate history and origin
6. Test: run `node tests/engine.test.js`, then check the date in the app

### Add a new screen

1. Create `src/screens/YourScreen.js`
2. Add it to `src/navigation/AppNavigator.js` — either a new tab or a stack screen
3. Import data via `useCalendar` hook or directly from `src/calendar.js`
4. **Never** import from `src/engine/` or `src/data/` in a screen file

### Debug a wrong date

1. Open `tests/engine.test.js`, add a test case with the wrong date
2. Run `node tests/engine.test.js` to confirm the failure
3. The `_jd` and `_n` fields on the engine output are debug helpers — log them to see what internal values were computed
4. Common culprits:
   - **Leap month:** is `isLeapMonth` being passed correctly?
   - **Doubled/skipped day:** is the 0-match or 2-match branch handling it correctly?
   - **Year boundary:** does the failure happen right around Losar? The YEAR_OFFSET or BETA constants may be involved

### Change a color or spacing value

1. Open `src/theme/colors.js`
2. Edit `light` or `dark`
3. Do not hardcode values anywhere in screen files — the token change propagates automatically

### Add a new Buddhist school/tradition

1. Open `src/data/holidays.js`, add to the `SCHOOLS` array at the bottom
2. Tag relevant holidays with the new school id in their `schools` array
3. The `SchoolPicker` component reads from `SCHOOLS` — no hardcoded list to update there
