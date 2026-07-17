# Mani Tibetan Calendar — Product Requirements Document

## Problem Statement

Tibetan and Himalayan Buddhist communities — especially younger diaspora members — have no good digital tool for their traditional calendar. Existing apps are either:
- Static (hardcoded year lookups, not real math)
- Ugly and outdated in design
- Limited to one tradition or region
- Missing educational context (they show dates but not why those dates matter)

The printed Men-Tsee-Khang almanac (lo-tho) is accurate but inaccessible to people who don't read Tibetan or don't have one nearby. There is one decent group-built calendar app, but it is not designed for diaspora users, does not personalize to your school, and lacks educational content about the festivals it lists.

The gap: no app exists that is (1) computationally accurate, (2) personalized to your Buddhist school, (3) covers the full Himalayan region, and (4) teaches you about the tradition while you use it.

---

## Target Users

**Primary:** Tibetan and Himalayan diaspora, ages 16–45, living outside their home region (India, Nepal, North America, Europe, Australia).

**Profile:**
- May not read Tibetan script fluently — needs English transliteration and explanations
- Follows one of the four main Buddhist schools (Gelug, Nyingma, Kagyu, Sakya) or Bon
- Grew up watching family consult a printed almanac for important dates (Losar, puja days, auspicious timing) but doesn't have easy access to one now
- Tech-comfortable, uses a smartphone daily
- Wants cultural authenticity — wrong dates or incorrect festival information are worse than no information

**Secondary:** Non-Tibetan practitioners of Tibetan Buddhism (Western dharma students, etc.) who follow a specific school and want to observe the same calendar their teacher follows.

**Not targeting (in v1):** General Buddhist audience, Theravada/Zen/other traditions, academic researchers.

---

## Product Vision

Mani Tibetan Calendar is the definitive digital Tibetan lunar calendar for the global Tibetan and Himalayan Buddhist community — accurate enough to trust, beautiful enough to use every day, and educational enough to teach the tradition to the next generation.

---

## Core Features

### Must-Have for Launch (v1)

**1. Tibetan Date Engine**
Real Phugpa astronomical calculation — not a lookup table. Handles leap months, doubled days, and skipped days correctly. Already built and verified against published reference dates.
Status: Complete (one known open bug — see Tickets).

**2. Today Screen**
Shows today's Tibetan date, lunar phase, day quality/karma rating, and upcoming festivals. The first screen a user sees every day.
Status: Built, needs UI polish.

**3. Monthly Calendar View**
Full month view with Tibetan day numbers, day quality indicators, and festival markers. Tap any day to get the full day detail sheet.
Status: Built, needs UI polish.

**4. School / Sect Personalization**
User selects their Buddhist school during onboarding: Gelug, Nyingma, Kagyu, Sakya, Bon, or Non-sectarian (all). The entire app — festivals, calendar highlights, practice days — filters to that school. A Kagyu practitioner sees only Kagyu-relevant content. A user can select multiple schools if they follow more than one tradition.
Status: Partially built. School picker and holiday filtering exist. Needs to be made more prominent and comprehensive across all screens.

**5. Region Selection**
User selects their cultural region: Tibet, Bhutan, Nepal, Ladakh, or Other. Regional holidays for that area are added on top of their school's holidays. School + region work as two independent filters — a Kagyu practitioner from Ladakh sees both Kagyu holidays and Ladakh-specific regional holidays.
Status: Not built. New feature.

**6. Himalayan Region Holidays**
Expand the holiday database to include region-specific holidays for:
- **Bhutan:** Zhabdrung's Death Anniversary, Blessed Rainy Day (Thrue Bab), National Day, Punakha Dromchoe, Paro Tsechu, Thimphu Tsechu, and other major tsechus
- **Nepal (Tibetan Buddhist):** Saga Dawa Mela in Boudhanath, Lhosar dates specific to Tamang/Gurung/Sherpa traditions
- **Ladakh:** Hemis Festival, Losar (Ladakhi date, which differs from Tibetan Losar by a month), Dosmoche, Gustor
Status: Not built. New feature.

**7. Festivals Screen with History and Origin**
A dedicated screen listing all festivals relevant to the user's school and region. Each festival is tappable and opens a detail page with:
- Full name in English and Tibetan script
- Date this year (Gregorian and Tibetan)
- What is observed (fasting, prayer, offerings, processions)
- History and origin — the story behind why this day is sacred
- Which schools observe it
Status: Festival list screen is built. Detail pages with educational content are not built.

**8. Astrology Screen (Jungtsi)**
Personal elemental astrology forecast based on birth year. Shows annual Mewa, Parkha, life energies (Sok, Lü, Wangthang, Lungta, La). 
Status: Built, needs UI polish.

**9. Date Converter**
Convert any Gregorian date to Tibetan and vice versa. Fix the known leap-month disambiguation bug.
Status: Built. Bug fix pending.

**10. Google Calendar Export**
User can export all Tibetan holidays for the current year to their Google Calendar. Uses Google OAuth 2.0 (PKCE flow, client-side — no backend needed). Requires internet connection.
Status: Not built. New feature. First time the app makes network calls.

**11. iCal Export (Offline Alternative)**
Generate a standard .ics file containing all Tibetan holidays that the user can import to any calendar app (Apple Calendar, Outlook, etc.). No Google account required. Works offline.
Status: Not built. New feature.

**12. UI/UX Polish Pass**
All existing screens reviewed and redesigned to match a higher standard than competing apps. Clean, modern, culturally respectful. Not decorative for its own sake — better hierarchy, better typography, better use of color to communicate day quality and festival significance.
Status: Ongoing. Needed before launch.

---

### Should-Have (v1 if time permits)

- Push notifications for upcoming festivals (3-day advance notice)
- Personal astrology detail — expanded explanation of Mewa number meaning, year forecast narrative
- Explanation tooltips for doubled/skipped days (most users will not understand why a day number repeats or disappears)
- Dark mode (system-synced)

### Nice-to-Have (Phase 2)

- Shareable festival cards (image with festival name, date, brief description — shareable to social media)
- Widget support (Today's Tibetan date on home screen)
- Multiple language support (Tibetan script more prominent, Hindi for Indian diaspora community)

### Explicitly NOT in v1

- Sacred sites / monastery directory (Phase 3-4)
- News feed or current events
- Social features or community content
- Backend server or user database
- Regional calendar variant engines (Bhutanese calendar system differs from Tibetan — covering holidays only, not rebuilding the engine for another tradition)
- Paid features or subscriptions

---

## App Flow

### First Launch
1. Splash screen → Onboarding
2. Onboarding Step 1: App intro, explain personalization
3. Onboarding Step 2: "Choose your school" — Gelug / Nyingma / Kagyu / Sakya / Bon / Non-sectarian
4. Onboarding Step 3: "Choose your region" — Tibet / Bhutan / Nepal / Ladakh / Other
5. → Enter main app (Today tab)

### Daily Use
1. Open app → Today tab
2. See today's Tibetan date, day quality, any festivals today or upcoming
3. Tap a festival → Festival detail page (history + origin)
4. Bottom tab: Calendar → browse the month, tap days
5. Bottom tab: Festivals → browse all festivals for the year
6. Bottom tab: Astrology → personal forecast
7. Bottom tab: Settings → change school/region, export to calendar, date converter

### Google Calendar Export Flow
1. Settings → "Add to Google Calendar"
2. App opens Google OAuth consent screen
3. User signs in and grants calendar write permission
4. App creates events in Google Calendar for all holidays this year
5. Confirmation shown, user returns to Settings

### iCal Export Flow
1. Settings → "Export calendar file (.ics)"
2. App generates .ics file with all holidays
3. System share sheet opens — user saves to Files or sends to Calendar app
4. Done — no account required

---

## Success Metrics

**Engagement:**
- D7 retention ≥ 30% (users returning 7 days after install)
- Festival detail pages: ≥ 40% of active users open at least one per week
- School personalization: ≥ 80% of users complete onboarding with a specific school selected (not "skip")

**Quality:**
- App Store / Google Play rating ≥ 4.5
- Zero reported date accuracy errors in community feedback
- Zero crashes on calendar edge cases (leap months, doubled days)

**Reach:**
- Google Calendar / iCal exports: tracked as a proxy for how many users want calendar integration
- Region selection distribution: used to prioritize which regional holiday sets to expand in Phase 2

---

## What We Are Deliberately NOT Building in v1

| Feature | Reason |
|---|---|
| Sacred sites directory | Requires content research for hundreds of sites. Phase 3-4. |
| News / current events | Would require a backend and content moderation. Scope creep. |
| Social / community features | Not the core value prop. Adds complexity and moderation burden. |
| Backend / server | Keeping the app fully local (except Google Calendar OAuth) is a feature — it means it works offline everywhere in the world, including areas with poor connectivity common in diaspora communities. |
| Bhutanese calendar engine | The Bhutanese system has diverged from the Tibetan Phugpa system. Rebuilding a second engine is a major undertaking. We cover Bhutanese *holidays* using the existing engine + Gregorian dates where needed. |
| Paid tier | Get to 1,000 users first. |
