# Mani Tibetan Calendar — Feature Ticket List

Work through these tickets in order. Each ticket is one focused task. Do not start a ticket until all its dependencies are done.

---

## Phase 1-A: Bug Fixes (do these first — they are the foundation)

### TICKET-01 — Fix leap-month ambiguity in tibetanToGregorian()
**Priority:** Must-have
**File:** `src/engine/tibetanCalendar.js`, `src/screens/ConverterScreen.js`
**Description:** `tibetanToGregorian(year, month, day)` cannot currently distinguish between a regular month and a leap month with the same number. In Tibetan year 2151, both a regular 6th month and a leap 6th month exist — calling `tibetanToGregorian(2151, 6, 15)` silently returns whichever it hits first in its brute-force scan.
**What to build:** Add an `isLeapMonth` boolean parameter to `tibetanToGregorian()`. In the brute-force scan loop, add a check: the matched Tibetan date's `isLeapMonth` field must equal the requested `isLeapMonth` value. Update the call site in `ConverterScreen.js` to pass this parameter.
**Acceptance criteria:**
- `tibetanToGregorian(2151, 6, 15, false)` returns the regular month's Gregorian date
- `tibetanToGregorian(2151, 6, 15, true)` returns the leap month's Gregorian date
- `ConverterScreen.js` has a "Leap month?" toggle that passes the value correctly
- `tests/engine.test.js` includes a test case for this

**Dependencies:** None

---

### TICKET-02 — Remove stale comment in tibetanCalendar.js
**Priority:** Nice-to-have (but do it now while touching the file)
**File:** `src/engine/tibetanCalendar.js`
**Description:** A comment near the mean-motion functions still references a deleted `interpolateCorrection` function. Find and remove it.
**Acceptance criteria:** No reference to `interpolateCorrection` anywhere in the file.
**Dependencies:** None

---

## Phase 1-B: Data Expansion

### TICKET-03 — Add region field to holiday data structure
**Priority:** Must-have
**File:** `src/data/holidays.js`
**Description:** The current holiday structure has a `schools` array (e.g. `['gelug', 'all']`). Add a parallel `regions` array to each holiday entry. Values: `'all'`, `'tibet'`, `'bhutan'`, `'nepal'`, `'ladakh'`. Holidays that apply everywhere keep `regions: ['all']`. Region-specific holidays get their specific tag (e.g. `regions: ['bhutan']`).
**Acceptance criteria:**
- Every existing holiday entry has a `regions` field
- Existing holidays that apply to all regions have `regions: ['all']`
- `getHolidaysForDay()` accepts a new `regions` parameter and filters correctly
**Dependencies:** None

---

### TICKET-04 — Add region selection to onboarding and settings
**Priority:** Must-have
**Files:** `src/hooks/useSchools.js` (or new `src/hooks/usePreferences.js`), `src/screens/OnboardingScreen.js`, `src/screens/SettingsScreen.js`
**Description:** Add a region preference stored in AsyncStorage alongside the existing school preference. Key: `mani.selectedRegion`. Options: Tibet, Bhutan, Nepal, Ladakh, Other. Add a region picker step to OnboardingScreen after the school picker. Add a region picker to SettingsScreen.
**Acceptance criteria:**
- User can select a region during onboarding
- Region is saved to AsyncStorage and reloaded on app start
- SettingsScreen shows current region and allows changing it
- Changing region immediately updates holiday filtering across the app
**Dependencies:** TICKET-03

---

### TICKET-05 — Add Bhutanese holidays to holiday database
**Priority:** Must-have
**File:** `src/data/holidays.js`
**Description:** Add the following Bhutanese holidays with `regions: ['bhutan']`. Use Gregorian-anchored dates for national holidays; use Tibetan-calendar-anchored dates for Buddhist observances. Holidays to add:
- Zhabdrung Kuchoe (Death Anniversary of Zhabdrung Ngawang Namgyel) — Tibetan 3rd month, day 10
- Blessed Rainy Day / Thrue Bab — Tibetan 7th month, day 22 (end of rainy season)
- Paro Tsechu — Tibetan 2nd month, days 10-15 (Nyingma-affiliated)
- Thimphu Tsechu — Tibetan 8th month, days 10-15
- Punakha Dromchoe — Tibetan 1st month, day 15
- National Day of Bhutan — December 17 (Gregorian-fixed)
- Coronation Day — November 1 (Gregorian-fixed)
**Acceptance criteria:**
- All holidays appear in FestivalsScreen when user has selected Bhutan as their region
- Tibetan-anchored Bhutanese holidays show correct Gregorian date each year (computed by engine, not hardcoded)
- National holidays appear on the correct Gregorian date
**Dependencies:** TICKET-03, TICKET-04

---

### TICKET-06 — Add Nepali Tibetan Buddhist holidays
**Priority:** Must-have
**File:** `src/data/holidays.js`
**Description:** Add Nepal-region holidays with `regions: ['nepal']`. Holidays to add:
- Losar (Tamang Lhosar) — Tibetan 12th month, day 1 (one month before standard Losar)
- Losar (Gurung/Tamu Lhosar) — falls on Poush Purnima, roughly December/January
- Losar (Sherpa Lhosar) — same as standard Tibetan Losar
- Saga Dawa Mela in Boudhanath — Tibetan 4th month, day 15 (same date as Saga Dawa Düchen but with specific Nepal significance)
- Buddha Jayanti (Nepal national holiday) — full moon of Baisakh (April/May Gregorian)
**Note:** Some of these dates are calculated differently from the Phugpa system — where the Gregorian date is fixed by official Nepali sources, use a Gregorian-fixed entry.
**Acceptance criteria:**
- All Nepal holidays appear when user selects Nepal as region
- Correct dates for the current year
**Dependencies:** TICKET-03, TICKET-04

---

### TICKET-07 — Add Ladakhi holidays
**Priority:** Must-have
**File:** `src/data/holidays.js`
**Description:** Add Ladakh-region holidays with `regions: ['ladakh']`. Holidays to add:
- Ladakhi Losar — Tibetan 11th month, day 1 (two months before standard Losar — Ladakh celebrates on a different month)
- Hemis Festival — Tibetan 5th month, days 9-10 (Drukpa Kagyu school, celebrates Guru Rinpoche's birth)
- Dosmoche — Tibetan 1st month, days 28-29 (Leh festival)
- Gustor at Thiksey — Tibetan 10th month, days 28-29
- Sindhu Darshan Festival — June (Gregorian-fixed, cultural not religious)
**Acceptance criteria:**
- All Ladakh holidays appear when user selects Ladakh
- Ladakhi Losar shows a different date than standard Tibetan Losar
**Dependencies:** TICKET-03, TICKET-04

---

### TICKET-08 — Write festival history and origin content
**Priority:** Must-have
**File:** `src/data/holidays.js`
**Description:** Add a `description` field to every major holiday entry in the database. This field contains 150–300 words of educational content: the origin of the festival, what happened historically or mythologically on that day, what is traditionally observed (prayers, fasting, offerings, processions), and why it is spiritually significant. Festivals to cover at minimum:
- Losar (Tibetan New Year)
- Saga Dawa Düchen (Buddha's birth, enlightenment, parinirvana)
- Lhabab Düchen (Buddha's descent from Tushita heaven)
- Chotrul Düchen (Festival of Miracles)
- Guru Rinpoche's birth anniversary (Nyingma/Kagyu)
- Drepung Shoton Festival
- Ganden Ngamchoe (Tsongkhapa's death anniversary — Gelug)
- Milarepa's birth anniversary (Kagyu)
- Uprising Day — March 10
- His Holiness the Dalai Lama's birthday — July 6
**Acceptance criteria:**
- Every major holiday has a non-empty `description` field
- Content is historically accurate and respectful in tone
- English only (no Tibetan in description field — Tibetan script is handled by existing TibetanText component)
**Dependencies:** None (can be done in parallel with other tickets)

---

## Phase 1-C: New Screens and Features

### TICKET-09 — Festival detail screen
**Priority:** Must-have
**Files:** New `src/screens/FestivalDetailScreen.js`, `src/navigation/AppNavigator.js`, `src/screens/FestivalsScreen.js`
**Description:** Create a new screen that shows the full detail of a single festival. Add it to the navigation stack so FestivalsScreen can navigate to it. The screen should display:
- Festival name (English + Tibetan script via TibetanText component)
- This year's Gregorian date and Tibetan date
- Which schools observe it
- The `description` field content (history and origin)
- A visual divider or icon indicating the lunar phase or significance tier
**Acceptance criteria:**
- Tapping any festival in FestivalsScreen navigates to its detail page
- All fields display correctly
- Back navigation works
- Screen handles missing `description` gracefully (shows "Content coming soon")
**Dependencies:** TICKET-08

---

### TICKET-10 — iCal export (.ics file)
**Priority:** Must-have (simpler than Google Calendar, do this first)
**Files:** New `src/utils/icsExport.js`, `src/screens/SettingsScreen.js`
**Dependencies needed:** `expo-file-system`, `expo-sharing` (both already in Expo SDK)
**Description:** Generate a standard RFC 5545 .ics file containing all Tibetan holidays for the current year. Each holiday becomes one VEVENT block with DTSTART, SUMMARY, and DESCRIPTION fields. Add an "Export calendar (.ics)" button to SettingsScreen. On tap, generate the file and open the system share sheet so the user can save it to Files or import directly to their calendar app.
**ICS format for each event:**
```
BEGIN:VEVENT
DTSTART;VALUE=DATE:20260101
SUMMARY:Losar — Tibetan New Year
DESCRIPTION:Brief description here
END:VEVENT
```
**Acceptance criteria:**
- Button appears in Settings under a "Calendar" section
- Generated .ics file contains all holidays for the current year with correct Gregorian dates
- File opens correctly when imported to Apple Calendar (test this)
- Works fully offline — no network call
**Dependencies:** TICKET-03, TICKET-04 (so regional holidays are included)

---

### TICKET-11 — Google Calendar export
**Priority:** Must-have
**Files:** New `src/utils/googleCalendar.js`, `src/screens/SettingsScreen.js`
**Dependencies needed:** `expo-auth-session`, `expo-web-browser` (for OAuth flow)
**Description:** Add Google Calendar integration. When the user taps "Add to Google Calendar" in Settings:
1. Open Google OAuth consent screen using `expo-auth-session` with PKCE flow
2. Request scope: `https://www.googleapis.com/auth/calendar.events`
3. On success, iterate over all holidays for the current year
4. For each holiday, make a POST request to `https://www.googleapis.com/calendar/v3/calendars/primary/events`
5. Show a progress indicator while events are being created
6. Show success confirmation with count of events added
**Architecture note:** This is the first time the app makes network calls. The OAuth token is NOT stored — the user re-authenticates each time they want to sync. This keeps the implementation simple and avoids managing token refresh.
**Acceptance criteria:**
- OAuth flow completes successfully with a real Google account
- Events appear in the user's Google Calendar with correct dates and names
- Error handling: show a clear message if OAuth fails or network is unavailable
- User does not need a Google account to use any other feature — this is purely optional
**Dependencies:** TICKET-03, TICKET-04, TICKET-10 (understand the data shape first)

---

## Phase 1-D: UI/UX Polish

### TICKET-12 — Today screen redesign
**Priority:** Must-have
**File:** `src/screens/HomeScreen.js`
**Description:** Redesign the Today screen to be visually striking and information-dense without feeling cluttered. Benchmark against the best Tibetan calendar app currently available. Key improvements:
- Tibetan date displayed large and prominently (this is the primary information)
- Tibetan script for the date alongside the romanized version
- Day quality communicated through color, not just a badge
- Upcoming festivals in the next 7 days shown as a horizontal scroll or stacked cards
- Lunar phase shown visually (moon icon that matches the actual phase)
- Clear visual hierarchy: date → quality → what's happening today → what's coming
**Acceptance criteria:**
- All existing data (date, quality, festivals, astrology) still present — nothing removed
- Visually cleaner than the current version
- Works in both light and dark mode
- No layout breakage on iPhone SE (small screen) or iPad
**Dependencies:** None (can be done in parallel)

---

### TICKET-13 — Calendar screen redesign
**Priority:** Must-have
**File:** `src/screens/CalendarScreen.js`
**Description:** Redesign the monthly calendar view. Key improvements:
- Festival days clearly marked with a color dot or icon (color matching the school/significance)
- Day quality visible at a glance (background tint or dot color)
- Leap month and doubled/skipped days visually distinguishable
- Current day clearly highlighted
- Month navigation (previous/next) clear and easy
- Tapping a day opens DayDetailSheet with smooth animation
**Acceptance criteria:**
- All months render correctly including months with 29, 30, and doubled-day months
- Leap months labeled clearly
- DayDetailSheet opens on tap
- Performance: scrolling between months is smooth (no jank)
**Dependencies:** None

---

### TICKET-14 — Festivals screen redesign
**Priority:** Must-have
**File:** `src/screens/FestivalsScreen.js`
**Description:** Redesign the festivals list. Key improvements:
- Group festivals by month (section headers)
- School filter pills at the top (tap to filter by Gelug / Nyingma / Kagyu / Sakya / Bon / All)
- Region filter alongside school filter
- Each festival card shows: name, Tibetan date, Gregorian date, school icons
- Tapping navigates to FestivalDetailScreen (TICKET-09)
- Past festivals for the year visually de-emphasized (grayed out)
**Acceptance criteria:**
- Filters work correctly — selecting Gelug shows only Gelug + shared holidays
- Selecting multiple schools shows the union
- Navigation to detail screen works
**Dependencies:** TICKET-09

---

### TICKET-15 — Onboarding redesign
**Priority:** Must-have
**File:** `src/screens/OnboardingScreen.js`
**Description:** Update onboarding to include the new region selection step (TICKET-04) and improve the visual design. Make it feel welcoming and culturally grounded — this is the first impression of the app.
**Acceptance criteria:**
- Step 1: School selection (existing)
- Step 2: Region selection (new)
- Can skip both and see everything
- Visually polished and works on all screen sizes
**Dependencies:** TICKET-04

---

## Phase 1-E: Documentation and Testing

### TICKET-16 — Update architecture.md for new features
**Priority:** Should-have
**File:** `architecture.md`
**Description:** After completing Phase 1-C tickets, update architecture.md to document: the new `regions` field in holiday data, the iCal export utility, the Google Calendar OAuth flow, and the FestivalDetailScreen navigation path.
**Dependencies:** TICKET-10, TICKET-11, TICKET-09

---

### TICKET-17 — Extend engine tests for leap month fix
**Priority:** Must-have
**File:** `tests/engine.test.js`
**Description:** After TICKET-01, add test cases that specifically verify the leap-month disambiguation. At minimum: verify `tibetanToGregorian(2151, 6, 15, false)` and `tibetanToGregorian(2151, 6, 15, true)` return different Gregorian dates.
**Dependencies:** TICKET-01

---

## Build Order Summary

```
Start here:
TICKET-01  Fix leap month bug
TICKET-02  Remove stale comment
TICKET-03  Add region field to data structure
TICKET-08  Write festival content (can do in parallel with 03)

Then:
TICKET-04  Region selection (onboarding + settings)
TICKET-05  Bhutanese holidays
TICKET-06  Nepali holidays
TICKET-07  Ladakhi holidays

Then:
TICKET-09  Festival detail screen
TICKET-10  iCal export
TICKET-11  Google Calendar export

Then (can be parallel with above):
TICKET-12  Today screen redesign
TICKET-13  Calendar screen redesign
TICKET-14  Festivals screen redesign
TICKET-15  Onboarding redesign

Finally:
TICKET-16  Update docs
TICKET-17  Engine tests
```
