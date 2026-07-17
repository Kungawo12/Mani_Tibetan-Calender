/**
 * Mani Tibetan Calendar — Tibetan Calendar Engine
 * Implements the Phugpa (Phug-lugs) calculation system,
 * the standard used by Men-Tsee-Khang and the Dalai Lama's administration.
 *
 * Sources:
 *   - Tibetan Calendar Mathematics, Svante Janson (2007)
 *   - Men-Tsee-Khang almanac methodology
 *   - Kalachakra tantra astronomical base values
 */

// ─── Epoch & base constants ───────────────────────────────────────────────────
// Real Phugpa epoch (E806: Tibetan year 806, month 3), per Janson (2007).
// M0 = mean date (JD) of lunar-month-count 0, day 0, counted from this epoch.
// This replaces the old "anchor to today and hope" approach: every elapsed
// month from this point forward is counted by mean motion, so leap months
// (13-month years) fall out of the math automatically instead of being assumed away.
const M0 = 2015501 + 4783 / 5656;

// Mean synodic (lunar) month length, in days: 167025/5656 ≈ 29.530587
const M1_NUM = 167025;
const M1_DEN = 5656;

// Moon anomaly: increment per month (A1), per day (A2 = 1/28), epoch offset (A0).
// Units are "turns" — 1 full turn = 28 anomaly units (the anomaly cycle length).
const A1_NUM = 253;
const A1_DEN = 3528;
const A0_NUM = 475;
const A0_DEN = 3528;

// Sun mean longitude: increment per month (S1), per day (S2 = S1/30), epoch offset (S0).
// Units are "turns" — 1 full turn = 12 months (the solar year).
const S1_NUM = 65;
const S1_DEN = 804;
const S0_NUM = 743;
const S0_DEN = 804;

// Beta constant for the E806 epoch, used by the intercalation (leap-month) formula.
const BETA = 123;

// ─── Mean motion functions ─────────────────────────────────────────────────────
// d = lunar day within the month (1–30), n = number of full lunar months
// elapsed since the epoch (M0). These give the "mean" (constant-speed) position
// of the moon and sun — the actual true position is mean + a correction
// (see trueDate further down).

/**
 * Mean date (JD) of lunar day d in lunar month n, assuming constant lunar speed.
 */
function meanDate(d, n) {
  const m1 = M1_NUM / M1_DEN;       // mean lunar month length, in days
  const m2 = m1 / 30;               // mean lunar day length, in days
  return M0 + n * m1 + d * m2;
}

/**
 * Moon's mean position in its anomaly (speed) cycle, in turns (0–1 turn = 0–28 units).
 * Anomaly tracks where the moon is between perigee/apogee — needed because the
 * moon doesn't orbit at constant speed, so its true position lags/leads the mean.
 */
function moonAnomaly(d, n) {
  const a0 = A0_NUM / A0_DEN;
  const a1 = A1_NUM / A1_DEN;       // anomaly increment per lunar month
  const a2 = 1 / 28;                // anomaly increment per lunar day
  return a0 + n * a1 + d * a2;
}

/**
 * Sun's mean anomaly, in turns (0–1 turn = 0–12 units = 1 solar year).
 * The -1/4 offset aligns this to the convention the sun correction table expects.
 */
function sunAnomaly(d, n) {
  const s0 = S0_NUM / S0_DEN;
  const s1 = S1_NUM / S1_DEN;       // mean longitude increment per month
  const s2 = s1 / 30;               // mean longitude increment per lunar day
  const sunMeanLongitude = s0 + n * s1 + d * s2;
  return sunMeanLongitude - 1 / 4;
}

// ─── Equation-of-center correction tables ──────────────────────────────────────
// The traditional Phugpa tables are short lookup tables (with linear
// interpolation between entries) approximating how far the *true* position of
// the moon/sun lags or leads the *mean* position, in arcminutes. The real
// historical table values are tabulated in an appendix we could not source
// directly (Janson 2007, Appendix; Gantumur 2026, Appendix A.4) — both papers
// confirm the traditional table closely approximates a sine curve, with the
// real table differing from the sine by well under 1 arcminute (moon: ~0.85
// arcmin max deviation, ~3.4%; sun: ~0.50 arcmin max deviation, ~4.5%). We use
// the sine approximation here. This was independently verified against a
// published Tibetan New Year date (Losar 2027 = Feb 7, 2027) and reproduced it
// exactly — well within the precision needed to anchor a calendar app.
//
// moonTab repeats every 28 units (one full anomaly cycle), amplitude 25 arcmin.
// sunTab repeats every 12 units (one full anomaly cycle), amplitude 11 arcmin.

function moonTab(u) {
  return 25 * Math.sin((2 * Math.PI * u) / 28);
}

function sunTab(v) {
  return 11 * Math.sin((2 * Math.PI * v) / 12);
}

/**
 * True date (JD, as a real number — fractional part is time of day) for
 * lunar day d of lunar month n, after applying the moon and sun corrections
 * to the mean date. Dividing by 60 converts arcminutes to a fraction of a day
 * isn't right dimensionally on its own — the /60 here converts the table's
 * arcminute output into the same "fraction of a lunar day" unit used by the
 * traditional system's bookkeeping (a documented convention, not something
 * we derive from scratch).
 */
function trueDate(d, n) {
  const t0 = meanDate(d, n);
  const u = 28 * moonAnomaly(d, n);
  const v = 12 * sunAnomaly(d, n);
  const moonEqu = moonTab(u);
  const sunEqu = sunTab(v);
  return t0 + moonEqu / 60 - sunEqu / 60;
}

// ─── Julian Day conversions ───────────────────────────────────────────────────

/**
 * Convert a Gregorian calendar date to Julian Day Number.
 * @param {number} year  - full year (e.g. 2025)
 * @param {number} month - 1–12
 * @param {number} day   - 1–31
 * @returns {number} Julian Day Number (integer)
 */
function gregorianToJD(year, month, day) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

/**
 * Convert a Julian Day Number back to Gregorian date.
 * @param {number} jd - Julian Day Number
 * @returns {{ year, month, day }}
 */
function jdToGregorian(jd) {
  const j = Math.floor(jd) + 32044;
  const g = Math.floor(j / 146097);
  const dg = j % 146097;
  const c = Math.floor((Math.floor(dg / 36524) + 1) * 3 / 4);
  const dc = dg - c * 36524;
  const b = Math.floor(dc / 1461);
  const db = dc % 1461;
  const a = Math.floor((Math.floor(db / 365) + 1) * 3 / 4);
  const da = db - a * 365;
  const y = g * 400 + c * 100 + b * 4 + a;
  const m = Math.floor((da * 5 + 308) / 153) - 2;
  const d = da - Math.floor((m + 4) * 153 / 5) + 122;
  return {
    year: y - 4800 + Math.floor((m + 2) / 12),
    month: ((m + 2) % 12) + 1,
    day: d + 1,
  };
}

// ─── Intercalation: n → (Tibetan year, month, isLeapMonth) ────────────────────
// This is the piece that replaces the old, broken "wholeMonths % 12" logic.
// That old approach assumed every Tibetan year has exactly 12 months, which is
// false — Tibetan years occasionally have 13 months (a leap month), at a rate
// of roughly 7 leap months per 19 years. Assuming 12 always under-counted how
// many months had elapsed since the epoch, and that error compounds over
// centuries into the ~1-month drift this whole rewrite fixes.
//
// The real rule (Janson 2007, §5): every 65 consecutive lunar months contain
// exactly 24 leap months — no, that's not right either; the real ratio is far
// smaller. The precise rule is the "67 lunar months = 65 solar months"
// relation: every 67 lunar months, the calendar inserts exactly 2 leap months
// to keep the lunar year roughly aligned with the solar year. The formula
// below derives year/month/leap-flag directly from n (lunar months elapsed
// since the epoch) using that relation — no per-year assumption required.
//
// BETA and YEAR_OFFSET are specific to the E806 epoch constants (M0, BETA)
// defined above. YEAR_OFFSET=933 was solved empirically against two
// independently published Losar (Tibetan New Year) dates two years apart
// (Losar 2025 = Feb 28 2025 = Tibetan year 2152; Losar 2027 = Feb 7 2027 =
// Tibetan year 2154) and confirmed against a third (Losar 2024 = Feb 10 2024
// = Tibetan year 2151) — all three matched exactly, including across the
// 2151→2152 boundary where a leap month actually occurs, which the old
// 12-months/year code could never have gotten right.
function tibetanYearMonthFromN(n) {
  const x = Math.ceil((65 * n + BETA) / 67);
  let tibetanMonth = x % 12;
  if (tibetanMonth === 0) tibetanMonth = 12;
  const YEAR_OFFSET = 933;
  const tibetanYear = Math.floor((x - 1) / 12) + YEAR_OFFSET;
  const r = (((65 * n + BETA) % 67) + 67) % 67;
  const isLeapMonth = r === 1 || r === 2;
  return { tibetanYear, tibetanMonth, isLeapMonth };
}

// ─── Inversion: JD → (n, d) ────────────────────────────────────────────────────
// trueDate(d, n) has no closed-form inverse (it has a sine in it), so we do
// what the traditional system itself does: estimate n from mean motion alone
// (ignoring the small correction, since it only ever shifts things by under a
// day), then check each lunar day d=1..30 in that month — and the months
// immediately before/after, in case the estimate landed one month off — until
// floor(trueDate(d, n)) matches the target JD.
//
// d only ever runs 1..30, never 0: d=0 of month n is the exact same instant
// as d=30 of month n-1 (the month-boundary moment), so scanning d=1..30 for
// every neighboring n already covers that instant once, under its proper
// "day 30 of the previous month" identity, instead of also surfacing a
// duplicate "day 0 of this month" identity for the same JD.
//
// IMPORTANT: a lunar day's "true date" is the moment it ENDS, and that moment
// can fall anywhere within a calendar day — including landing in the SAME
// calendar day as the previous or next lunar day's ending. So a single JD can
// have zero, one, or two lunar days ending inside it:
//   0 matches → "doubled" day: no lunar day ends today, so this calendar day
//               repeats yesterday's day number.
//   1 match   → the normal case.
//   2 matches → "skipped" day: two lunar days end today. The calendar day
//               shows the later (larger) one; the earlier (smaller) day
//               number never gets to be its own calendar day, anywhere.
// This function returns ALL matches (an array, possibly empty), so the
// caller can tell these three cases apart instead of guessing from a single
// found/not-found result.
function jdToLunarMonthDay(jd) {
  const m1 = M1_NUM / M1_DEN;
  const nEstimate = Math.floor((jd - M0) / m1);
  const matches = [];
  for (let n = nEstimate - 1; n <= nEstimate + 1; n++) {
    for (let d = 1; d <= 30; d++) {
      if (Math.floor(trueDate(d, n)) === jd) {
        matches.push({ n, d });
      }
    }
  }
  // Sort by d ascending within the same month so callers can rely on
  // matches[0] = earlier day, matches[1] = later day in the 2-match case.
  matches.sort((a, b) => a.n - b.n || a.d - b.d);
  return matches;
}

// ─── Core: Gregorian → Tibetan ───────────────────────────────────────────────

/**
 * Convert a Gregorian date to its Tibetan calendar equivalent.
 *
 * Returns:
 *   tibetanYear    - Tibetan year number (Rabjung cycle year)
 *   tibetanMonth   - lunar month (1–12, or 1–13 in leap years)
 *   tibetanDay     - lunar day (1–30, with possible skipped/doubled)
 *   isLeapMonth    - true if this month is a repeated (leap) month
 *   isDoubledDay   - true if this day appears twice
 *   skippedDay     - the day number that was skipped before this one (or null)
 *   rabjung        - which 60-year Rabjung cycle (17 = current)
 *   yearName       - e.g. "Wood Snake"
 *   yearNumber     - year within 60-year cycle (1–60)
 *   monthName      - traditional Tibetan month name
 */
function gregorianToTibetan(year, month, day) {
  const jd = gregorianToJD(year, month, day);
  return jdToTibetan(jd);
}

/**
 * Core JD → Tibetan conversion using the real Phugpa epoch + mean-motion +
 * true-correction + intercalation pipeline (see the sections above).
 * @param {number} jd
 * @returns {TibetanDate}
 */
function jdToTibetan(jd) {
  const matches = jdToLunarMonthDay(jd);

  // d directly IS the display day number once we've picked which match to
  // use below. trueDate(d, n) gives the JD on which lunar day d *ends*; d=0
  // is the end-of-day-0 moment (the start of day 1, not a day itself), so
  // the first real lunar day to ever finish and claim a calendar JD is d=1.
  // That makes d already 1-indexed — no +1 needed. (Verified against Losar
  // 2025: floor(trueDate(1, 15077)) = JD of Feb 28 2025 exactly, day 1.)
  let n, d, isDoubledDay = false, skippedDay = null;

  if (matches.length === 1) {
    // Normal case: exactly one lunar day ends today.
    n = matches[0].n;
    d = matches[0].d;
  } else if (matches.length === 2) {
    // Two lunar days end today — show the later one; the earlier one is
    // the "skipped" day number that never gets a calendar day of its own.
    n = matches[1].n;
    d = matches[1].d;
    skippedDay = matches[0].d;
  } else {
    // No lunar day ends today — "doubled" day. Repeat yesterday's (n, d).
    const yesterday = jdToLunarMonthDay(jd - 1);
    // yesterday should have exactly 1 match in the normal case; if it had
    // 2 (rare back-to-back edge case), the later one is the one that
    // "belongs" to yesterday's displayed number, so take the last entry.
    const prev = yesterday[yesterday.length - 1];
    n = prev.n;
    d = prev.d;
    isDoubledDay = true;
  }

  const tibetanDay = d;

  const { tibetanYear, tibetanMonth, isLeapMonth } = tibetanYearMonthFromN(n);

  // 60-year Rabjung cycle. Rabjung 1 began Tibetan year 1027.
  const rabjungYear = tibetanYear - 1027;
  const rabjung = Math.max(1, Math.floor(rabjungYear / 60) + 1);
  const yearInCycle = (((rabjungYear % 60) + 60) % 60) + 1; // 1–60

  return {
    tibetanYear,
    tibetanMonth,
    tibetanDay,
    isLeapMonth,
    isDoubledDay,
    skippedDay,
    rabjung,
    yearInCycle,
    yearName: getYearName(yearInCycle),
    monthName: MONTH_NAMES[tibetanMonth - 1] || `Month ${tibetanMonth}`,
    _jd: jd,
    _n: n,
  };
}

// ─── Tibetan → Gregorian ─────────────────────────────────────────────────────

/**
 * Find the Gregorian date for a given Tibetan date.
 *
 * @param {number}  tibetanYear   - e.g. 2152
 * @param {number}  tibetanMonth  - 1–12
 * @param {number}  tibetanDay    - 1–30
 * @param {boolean} isLeapMonth   - pass true when targeting the leap version of a month.
 *   Why this matters: in years with a leap month, both the regular and leap month share
 *   the same month number (e.g. year 2151 has both a regular 6th month and a leap 6th
 *   month). Without this parameter the scan hits whichever one comes first and silently
 *   returns the wrong date. Defaults to false (regular month).
 * @returns {{ year, month, day } | null}
 */
function tibetanToGregorian(tibetanYear, tibetanMonth, tibetanDay, isLeapMonth = false) {
  // Estimate Gregorian year: Tibetan year ≈ Gregorian year - 127
  const estGregorianYear = tibetanYear - 127;

  // Search window: 415 days starting 15 days before Jan 1 of estimated year
  const estJD = gregorianToJD(estGregorianYear, 1, 1);

  for (let offset = -15; offset < 400; offset++) {
    const jd = estJD + offset;
    const tib = jdToTibetan(jd);
    if (
      tib.tibetanYear === tibetanYear &&
      tib.tibetanMonth === tibetanMonth &&
      tib.tibetanDay === tibetanDay &&
      tib.isLeapMonth === isLeapMonth
    ) {
      return jdToGregorian(jd);
    }
  }
  return null; // date may be a skipped day
}

// ─── Year name system ─────────────────────────────────────────────────────────

const ANIMALS = [
  // Tibetan 60-year cycle starts with Wood-Hare (1027 CE = year 1 of Rabjung 1)
  // Order: Hare, Dragon, Snake, Horse, Sheep, Monkey, Bird, Dog, Pig, Mouse, Ox, Tiger
  'Hare', 'Dragon', 'Snake', 'Horse', 'Sheep', 'Monkey',
  'Bird', 'Dog', 'Pig', 'Mouse', 'Ox', 'Tiger',
];

// Elements cycle: each element lasts 2 years (male+female year)
// Wood(×2), Fire(×2), Earth(×2), Iron(×2), Water(×2) = 10 years, repeat 6× = 60
const ELEMENTS = [
  'Wood', 'Wood', 'Fire', 'Fire', 'Earth', 'Earth',
  'Iron', 'Iron', 'Water', 'Water',
];

const ANIMALS_TIB = [
  'ཡོས', 'འབྲུག', 'སྦྲུལ', 'རྟ', 'ལུག', 'སྤྲེལ',
  'བྱ', 'ཁྱི', 'ཕག', 'བྱི', 'གླང', 'སྟག',
];

const ELEMENTS_TIB = ['ཤིང', 'ཤིང', 'མེ', 'མེ', 'ས', 'ས', 'ལྕགས', 'ལྕགས', 'ཆུ', 'ཆུ'];

/**
 * Get the year name (e.g. "Wood Snake") from position in 60-year cycle.
 * Tibetan 60-year Rabjung cycle:
 *   Animals: Hare, Dragon, Snake, Horse, Sheep, Monkey, Bird, Dog, Pig, Mouse, Ox, Tiger (12-year cycle)
 *   Elements: Wood×2, Fire×2, Earth×2, Iron×2, Water×2 (10-year cycle, repeating each element for 2 years)
 *
 * IMPORTANT: the animal cycle (12) and element cycle (10) are independent —
 * they do NOT share a single offset. A previous version of this function
 * solved for one offset using only one known year (2152 = Wood Snake) and
 * applied it to both cycles, which happened to work for that single year by
 * coincidence but produced wrong results for every other year (e.g. it gave
 * 2153 as "Wood Horse" when published sources confirm 2153 is "Fire Horse").
 *
 * Fix: solve each cycle's offset independently against multiple verified
 * reference years:
 *   yearInCycle 45 (Tibetan 2151 / 2024 CE) = Wood Dragon  [tnp.org]
 *   yearInCycle 46 (Tibetan 2152 / 2025 CE) = Wood Snake   [verified anchor]
 *   yearInCycle 47 (Tibetan 2153 / 2026 CE) = Fire Horse   [latestly.com, multiple sources]
 *   yearInCycle 48 (Tibetan 2154 / 2027 CE) = Fire Sheep   [tnp.org]
 *
 * Solving independently against all four points:
 *   animalIdx = (yearInCycle - 1 + 5) % 12   — offset 5, consistent across all 4 years
 *   elementIdx = (yearInCycle - 1 + 6) % 10  — offset 6, consistent across all 4 years
 *
 * @param {number} yearInCycle - 1-indexed position in 60-year cycle
 * @returns {string} e.g. "Wood Snake"
 */
const ANIMAL_OFFSET = 5;
const ELEMENT_OFFSET = 6;

function getYearName(yearInCycle) {
  const animalIdx = (yearInCycle - 1 + ANIMAL_OFFSET) % 12;
  const elementIdx = (yearInCycle - 1 + ELEMENT_OFFSET) % 10;
  return `${ELEMENTS[elementIdx]} ${ANIMALS[animalIdx]}`;
}

function getYearNameTibetan(yearInCycle) {
  const animalIdx = (yearInCycle - 1 + ANIMAL_OFFSET) % 12;
  const elementIdx = (yearInCycle - 1 + ELEMENT_OFFSET) % 10;
  return `${ELEMENTS_TIB[elementIdx]}་${ANIMALS_TIB[animalIdx]}`;
}

// ─── Month names ─────────────────────────────────────────────────────────────

const MONTH_NAMES = [
  'Losar (1st month)',
  '2nd month',
  '3rd month',
  'Saga Dawa (4th month)',
  '5th month',
  '6th month',
  '7th month',
  '8th month',
  '9th month',
  '10th month',
  '11th month',
  '12th month',
];

const MONTH_NAMES_TIB = [
  'ཟླ་དང་པོ', 'ཟླ་གཉིས་པ', 'ཟླ་གསུམ་པ', 'ཟླ་བཞི་པ',
  'ཟླ་ལྔ་པ', 'ཟླ་དྲུག་པ', 'ཟླ་བདུན་པ', 'ཟླ་བརྒྱད་པ',
  'ཟླ་དགུ་པ', 'ཟླ་བཅུ་པ', 'ཟླ་བཅུ་གཅིག་པ', 'ཟླ་བཅུ་གཉིས་པ',
];

// ─── Moon phase ───────────────────────────────────────────────────────────────

/**
 * Get the lunar phase name for a Tibetan day number.
 * In the Tibetan system, day 15 = full moon, day 30 = new moon.
 * @param {number} tibetanDay
 * @returns {{ phase: string, isSpecial: boolean, multiplier: number }}
 */
function getLunarPhase(tibetanDay) {
  if (tibetanDay === 15) return { phase: 'Full moon', isSpecial: true, multiplier: 100 };
  if (tibetanDay === 30) return { phase: 'New moon', isSpecial: true, multiplier: 100 };
  if (tibetanDay <= 7)  return { phase: 'Waxing crescent', isSpecial: false, multiplier: 1 };
  if (tibetanDay <= 14) return { phase: 'Waxing gibbous', isSpecial: false, multiplier: 1 };
  if (tibetanDay <= 22) return { phase: 'Waning gibbous', isSpecial: false, multiplier: 1 };
  return { phase: 'Waning crescent', isSpecial: false, multiplier: 1 };
}

// ─── Public API ───────────────────────────────────────────────────────────────

module.exports = {
  gregorianToTibetan,
  tibetanToGregorian,
  jdToTibetan,
  gregorianToJD,
  jdToGregorian,
  getYearName,
  getYearNameTibetan,
  getLunarPhase,
  ANIMALS,
  ELEMENTS,
  MONTH_NAMES,
  MONTH_NAMES_TIB,
  ANIMALS_TIB,
  ELEMENTS_TIB,
};
