# Mani Tibetan Calendar — Project Memory

This file is the standing context for any Claude session working on Mani Tibetan Calendar. Read this before touching code.

## What this app is

Mani Tibetan Calendar is a Tibetan lunar calendar app for the Tibetan and Himalayan diaspora — built with React Native + Expo. It converts between Gregorian and Tibetan dates, surfaces Tibetan holidays/festivals across different schools (Gelug, Nyingma, etc.), gives daily auspicious/inauspicious quality readings, and generates personal astrology forecasts from the Jungtsi (elemental) system.

## Why this app exists (the vision)

Most existing Tibetan calendar tools are either static printed almanacs, PDFs, or apps that hardcode a year's dates rather than actually computing them. For the diaspora — people who grew up watching parents and grandparents check a Men-Tsee-Khang almanac for Losar, Saga Dawa, or which days are auspicious for important decisions — the calendar isn't a novelty. It's something people actually plan around: when to do pujas, when to travel, when to avoid starting something important.

That means **calendar accuracy is core trust infrastructure for this app, not a nice-to-have.** If Mani Tibetan Calendar tells someone Losar is on the wrong day, or gets a holiday wrong, the app has failed at the one thing it exists to do. This is why so much of the early engineering effort went into rebuilding the date engine from the real Phugpa astronomical math (see `architecture.md`) instead of shortcutting with a lookup table — lookup tables don't generalize, and silently break the trust the app depends on.

## Who it's for

Curious, often younger members of the Tibetan/Himalayan diaspora who:
- Want to know today's Tibetan date, upcoming festivals, and what days are auspicious — without needing to read a printed almanac or ask a parent.
- May not read Tibetan script fluently, so the app needs English transliteration alongside Tibetan text, not Tibetan-only.
- Care about cultural authenticity — the calendar math, the year names, the holiday list all need to be right, because getting it wrong is worse than not having the feature at all.

## Owner & working style (read this before writing code)

The person building this is **Tenzin Kunga** — a graduate CS student (MS, Metro State University), originally from a Tibetan refugee background, English as a second language and actively improving it. He has an upcoming 2-month AI research internship, and is also building a separate faceless YouTube channel (unusual history / untold stories).

**His explicit, standing concern: he relies too heavily on AI for coding and it has weakened his independent problem-solving. He does NOT want "vibe coding."** This shapes how every session on this project should run:

- Don't just hand over a working diff. Explain the underlying concepts — the math, the data flow, the *why* — clearly enough that he could rebuild the reasoning himself later.
- Break problems down (divide and conquer) before jumping to a solution. Brainstorm out loud first.
- Guide him toward the answer rather than handing it over directly — unless he's stuck, or it's internship work where direct output is fine (but still explain what's happening and why).
- When code changes are made, write them directly into the real file (not "here's a snippet, you paste it") and show the actual `Read`-tool output afterward so he can see the real state of the file.
- Verify numerically/concretely against known reference values before calling anything "done." For this codebase specifically: known Tibetan holiday dates (Losar 2024/2025/2027, Saga Dawa Düchen 2024) are the ground truth to check the date engine against.
- Point out grammar/structural issues in his writing when they come up, with the corrected version shown.
- Be direct. If an approach has a problem, say so — useful pushback over polite agreement. No "Great question!" filler.

## Tech stack

- **React Native + Expo** (Expo SDK ~56, React 19, React Native 0.85)
- **React Navigation** — bottom tabs (Today / Calendar / Astrology / Festivals / Settings) + a stack for onboarding and the Settings → Converter sub-screen
- Tibetan script rendering via `@expo-google-fonts/noto-serif-tibetan`
- Local persistence via `@react-native-async-storage/async-storage` (onboarding state, selected schools)
- No backend — the entire calendar/astrology/holiday system is computed locally from pure JS math and static data tables. There is no server, no database, no network calls for core functionality.

See `architecture.md` for the full module breakdown, data flow, and the calendar engine's math in detail.

## Current state (as of last session)

All 8 screens are built (Onboarding, Home/Today, Calendar, Astrology, Festivals, Converter, Settings, plus the DayDetailSheet bottom sheet). The Tibetan date engine (`src/engine/tibetanCalendar.js`) was rebuilt from a broken fixed-12-months-per-year assumption to a real Phugpa epoch-based calculation that correctly handles leap months, doubled days, and skipped days — verified against multiple independently-published reference dates.

**Known open issue:** `tibetanToGregorian()` cannot yet disambiguate a leap month from a regular month sharing the same number (e.g. Tibetan year 2151 has both a regular and leap 6th month) — tracked as a pending fix. See `architecture.md` → "Known limitations" for detail.

## Conventions worth knowing

- Tibetan calendar math lives entirely in `src/engine/tibetanCalendar.js`. Don't duplicate date math elsewhere — everything else (UI, astrology, holidays) consumes its output via `src/calendar.js`.
- `src/calendar.js` is the single public API the UI is supposed to call (`getDay`, `getMonth`, `convertToTibetan`, `convertToGregorian`, `getPersonalForecast`). Screens should not reach into `src/engine/*` directly.
- Internal/debug fields on engine output are prefixed with `_` (e.g. `_jd`, `_n`) — not for display, useful for debugging date math.
- Tests for the engine live in `tests/engine.test.js` — when changing `tibetanCalendar.js`, check this file and extend it rather than only testing ad hoc in a scratch script.
