/**
 * Mani Tibetan Calendar — Main Calendar API
 *
 * The single entry point for the app. Combines the calculation engine,
 * astrology engine, and holiday database into one clean interface.
 *
 * Usage:
 *   const calendar = require('./calendar');
 *   const today = calendar.getDay(2025, 6, 11, ['gelug', 'nyingma']);
 *   const month = calendar.getMonth(2025, 6, ['all']);
 */

const {
  gregorianToTibetan,
  tibetanToGregorian,
  jdToGregorian,
  gregorianToJD,
  getLunarPhase,
  getYearName,
  getYearNameTibetan,
} = require('./engine/tibetanCalendar');

const {
  getBirthChart,
  getDayQuality,
  getTsheLha,
  getCeremonyDays,
  getAnnualMewa,
  getLifeEnergies,
  MEWA,
} = require('./engine/astrology');

const {
  getHolidaysForDay,
  getGregorianHolidaysForDay,
  getKarmaMultiplier,
  getAllHolidaysForSchools,
  SCHOOLS,
  REGIONS,
} = require('./data/holidays');

// ─── Single day ───────────────────────────────────────────────────────────────

/**
 * Get the complete data for a single Gregorian date.
 * This is the primary function the app UI will call.
 *
 * @param {number} gYear  - Gregorian year
 * @param {number} gMonth - Gregorian month (1–12)
 * @param {number} gDay   - Gregorian day
 * @param {string[]} schools - user's selected schools (e.g. ['gelug', 'nyingma'])
 * @returns {DayData}
 */
function getDay(gYear, gMonth, gDay, schools = ['all']) {
  // 1. Core Tibetan date
  const tib = gregorianToTibetan(gYear, gMonth, gDay);

  // 2. Lunar phase
  const lunarPhase = getLunarPhase(tib.tibetanDay);

  // 3. Auspicious/inauspicious quality
  const dayQuality = getDayQuality(tib.tibetanDay, schools);

  // 3b. Tshe-lha 5-quality cycle (Dga'/Joy, Bzang/Excellence, Rgyal/Triumphant,
  //     Rgan/Declining, Nub/Setting) — recognized in the Men-Tsee-Khang Lo-Tho
  const tsheLha = getTsheLha(tib.tibetanDay);

  // 3c. Fixed monthly ceremony / practice day markers
  const ceremonyDays = getCeremonyDays(tib.tibetanDay);

  // 4. Holidays for this Tibetan day
  const tibetanHolidays = getHolidaysForDay(tib.tibetanMonth, tib.tibetanDay, schools);

  // 5. Gregorian-fixed holidays (March 10, July 6, etc.)
  const gregorianHolidays = getGregorianHolidaysForDay(gMonth, gDay);

  const holidays = [...tibetanHolidays, ...gregorianHolidays];

  // 6. Karma multiplier (highest from all sources)
  const lunarMultiplier = lunarPhase.multiplier;
  const holidayMultiplier = holidays.length > 0 ? Math.max(...holidays.map(h => h.multiplier)) : 1;
  const qualityMultiplier = dayQuality.quality === 'holy' ? 100 : dayQuality.quality === 'auspicious' ? 10 : 1;
  const tibKarmaMultiplier = getKarmaMultiplier(tib.tibetanMonth, tib.tibetanDay, schools);
  const karmaMultiplier = Math.max(lunarMultiplier, holidayMultiplier, qualityMultiplier, tibKarmaMultiplier);

  // 7. Annual Mewa
  const annualMewa = getAnnualMewa(tib.tibetanYear);

  return {
    // Gregorian
    gregorian: { year: gYear, month: gMonth, day: gDay },

    // Tibetan
    tibetan: {
      year: tib.tibetanYear,
      month: tib.tibetanMonth,
      day: tib.tibetanDay,
      monthName: tib.monthName,
      yearName: tib.yearName,
      yearNameTibetan: getYearNameTibetan(tib.yearInCycle),
      rabjung: tib.rabjung,
      isLeapMonth: tib.isLeapMonth,
      isDoubledDay: tib.isDoubledDay,
      skippedDay: tib.skippedDay,
    },

    // Lunar
    lunarPhase,

    // Quality
    dayQuality,
    karmaMultiplier,

    // Tshe-lha 5-quality cycle (from Men-Tsee-Khang Lo-Tho tradition)
    tsheLha,

    // Monthly ceremony / practice markers (Sojong, Tshogs, etc.)
    ceremonyDays,

    // Holidays
    holidays,

    // Astrology
    annualMewa,
    annualMewaData: MEWA[annualMewa],
  };
}

// ─── Full month ───────────────────────────────────────────────────────────────

/**
 * Get data for every day in a Gregorian month.
 * Returns an array of DayData objects.
 *
 * @param {number} gYear
 * @param {number} gMonth
 * @param {string[]} schools
 * @returns {DayData[]}
 */
function getMonth(gYear, gMonth, schools = ['all']) {
  const daysInMonth = new Date(gYear, gMonth, 0).getDate();
  const days = [];

  for (let d = 1; d <= daysInMonth; d++) {
    days.push(getDay(gYear, gMonth, d, schools));
  }

  return days;
}

// ─── Date conversion ──────────────────────────────────────────────────────────

/**
 * Convert a Gregorian date to Tibetan.
 * @param {number} year, month, day
 * @returns {TibetanDate}
 */
function convertToTibetan(year, month, day) {
  return gregorianToTibetan(year, month, day);
}

/**
 * Convert a Tibetan date to Gregorian.
 * @param {number}  tibYear
 * @param {number}  tibMonth
 * @param {number}  tibDay
 * @param {boolean} isLeapMonth - true when converting the leap version of a month
 * @returns {{ year, month, day } | null}
 */
function convertToGregorian(tibYear, tibMonth, tibDay, isLeapMonth = false) {
  return tibetanToGregorian(tibYear, tibMonth, tibDay, isLeapMonth);
}

// ─── Personal horoscope ───────────────────────────────────────────────────────

/**
 * Generate a personal birth chart + current year forecast.
 * @param {number} birthGYear  - Gregorian birth year
 * @param {number} birthGMonth
 * @param {number} birthGDay
 * @param {'male'|'female'} gender
 * @param {number} currentTibetanYear
 * @returns {PersonalForecast}
 */
function getPersonalForecast(birthGYear, birthGMonth, birthGDay, gender, currentTibetanYear) {
  // Get Tibetan birth date
  const birthTib = gregorianToTibetan(birthGYear, birthGMonth, birthGDay);

  // Birth chart
  const chart = getBirthChart(birthTib.tibetanYear, gender);

  // Current year Mewa
  const currentMewa = getAnnualMewa(currentTibetanYear);

  // Life energies for this year
  const energies = getLifeEnergies(chart.mewa, currentMewa);

  // Current year name
  const currentYearInCycle = ((currentTibetanYear - 901) % 60 + 60) % 60 + 1;
  const currentYearName = getYearName(currentYearInCycle);

  return {
    birthDate: { gregorian: { year: birthGYear, month: birthGMonth, day: birthGDay }, tibetan: birthTib },
    chart,
    currentYear: {
      tibetanYear: currentTibetanYear,
      yearName: currentYearName,
      mewa: currentMewa,
      mewaData: MEWA[currentMewa],
    },
    energies,
    favorableDays: chart.favorableDays || [],
    summary: `As a ${chart.element} ${chart.animal}, this ${currentYearName} year brings ${energies.lungta.level.toLowerCase()} fortune (Lungta). Element interaction: ${energies.elementRelation.relationship}.`,
  };
}

// ─── Utilities ────────────────────────────────────────────────────────────────

/**
 * Get all available schools.
 */
function getSchools() {
  return SCHOOLS;
}

/**
 * Get all available regions.
 */
function getRegions() {
  return REGIONS;
}

/**
 * Get all holidays for the given schools + regions (used by FestivalsScreen).
 * Returns holidays that match the school OR are specific to the region.
 * @param {string[]} schools - e.g. ['gelug', 'nyingma'] or ['all']
 * @param {string[]} regions - e.g. ['bhutan'] or ['all']
 */
function getAllHolidays(schools = ['all'], regions = ['all']) {
  return getAllHolidaysForSchools(schools, regions);
}

/**
 * Format a karma multiplier for display.
 * @param {number} multiplier
 * @returns {string}
 */
function formatMultiplier(multiplier) {
  if (multiplier >= 10000000) return '×10 million';
  if (multiplier >= 1000000)  return '×1 million';
  if (multiplier >= 100000)   return '×100,000';
  if (multiplier >= 1000)     return '×1,000';
  if (multiplier >= 100)      return '×100';
  if (multiplier >= 10)       return '×10';
  return '';
}

module.exports = {
  getDay,
  getMonth,
  convertToTibetan,
  convertToGregorian,
  getPersonalForecast,
  getSchools,
  getRegions,
  getAllHolidays,
  formatMultiplier,
};
