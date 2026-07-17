/**
 * Mani Tibetan Calendar — Tibetan Astrology Engine
 *
 * Covers the Jungtsi (elemental) system:
 *   - 9 Mewa (magic square numbers) with colors and elements
 *   - 8 Parkha (trigrams) with directions and qualities
 *   - 12 animal signs with elements and genders
 *   - 5 life force energies (Sok, Lü, Wangthang, Lungta, La)
 *   - Auspicious/inauspicious day quality
 *   - Karma multiplier days
 *
 * Sources:
 *   - Men-Tsee-Khang astrology department publications
 *   - Namkhai Norbu, "Drung, Deu and Bon" (1995)
 *   - Dr. Alexander Berzin, StudyBuddhism.com astrology series
 */

// ─── 9 Mewa (magic square numbers) ───────────────────────────────────────────

/**
 * The 9 Mewa are magic square numbers arranged in a 3×3 grid.
 * Each has a color, element, direction, and karmic meaning.
 * They cycle through years, months, and days.
 */
const MEWA = {
  1: {
    number: 1,
    color: 'White',
    colorTib: 'དཀར་པོ',
    element: 'Iron',
    direction: 'North',
    quality: 'Leadership, intelligence; health risks from overexertion',
    favorable: ['Mouse', 'Ox'],
    bodyPart: 'Kidneys',
  },
  2: {
    number: 2,
    color: 'Black',
    colorTib: 'ནག་པོ',
    element: 'Water',
    direction: 'Southwest',
    quality: 'Nurturing, receptive; tendency toward worry',
    favorable: ['Dragon', 'Sheep'],
    bodyPart: 'Stomach',
  },
  3: {
    number: 3,
    color: 'Blue',
    colorTib: 'སྔོན་པོ',
    element: 'Water',
    direction: 'East',
    quality: 'Vitality, ambition; impulsive nature',
    favorable: ['Tiger', 'Hare'],
    bodyPart: 'Liver',
  },
  4: {
    number: 4,
    color: 'Green',
    colorTib: 'ལྗང་ཁུ',
    element: 'Wood',
    direction: 'Southeast',
    quality: 'Gentle, communicative; indecisive',
    favorable: ['Dragon', 'Snake'],
    bodyPart: 'Gallbladder',
  },
  5: {
    number: 5,
    color: 'Yellow',
    colorTib: 'སེར་པོ',
    element: 'Earth',
    direction: 'Center',
    quality: 'Central power, stability; stubbornness',
    favorable: ['All signs'],
    bodyPart: 'Spleen',
  },
  6: {
    number: 6,
    color: 'White (6)',
    colorTib: 'དཀར་པོ',
    element: 'Iron',
    direction: 'Northwest',
    quality: 'Authority, precision; rigidity',
    favorable: ['Dog', 'Pig'],
    bodyPart: 'Lungs',
  },
  7: {
    number: 7,
    color: 'Red',
    colorTib: 'དམར་པོ',
    element: 'Fire',
    direction: 'West',
    quality: 'Joy, sociable; superficial',
    favorable: ['Monkey', 'Bird'],
    bodyPart: 'Heart',
  },
  8: {
    number: 8,
    color: 'White (8)',
    colorTib: 'དཀར་པོ',
    element: 'Earth',
    direction: 'Northeast',
    quality: 'Steadfast, honest; inflexible',
    favorable: ['Ox', 'Tiger'],
    bodyPart: 'Large intestine',
  },
  9: {
    number: 9,
    color: 'Maroon',
    colorTib: 'སྨུག་པོ',
    element: 'Fire',
    direction: 'South',
    quality: 'Fame, brilliance; pride',
    favorable: ['Horse', 'Snake'],
    bodyPart: 'Eyes',
  },
};

/**
 * The Mewa magic square — numbers arranged so every row/column/diagonal = 15.
 *  4  9  2
 *  3  5  7
 *  8  1  6
 */
const MEWA_SQUARE = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];

/**
 * Calculate the birth Mewa from a Tibetan birth year.
 * Males: Mewa descends from 9 (9, 8, 7, 6…)
 * Females: Mewa ascends from 1 (1, 2, 3, 4…)
 *
 * @param {number} tibetanBirthYear
 * @param {'male'|'female'} gender
 * @returns {number} Mewa number 1–9
 */
function getBirthMewa(tibetanBirthYear, gender) {
  // Reference: Year 2144 (2017 CE) = Mewa 2 for males
  const referenceYear = 2144;
  const referenceMewaMale = 2;

  const yearDiff = tibetanBirthYear - referenceYear;

  let mewa;
  if (gender === 'male') {
    // Males count down: each year, mewa decreases by 1
    mewa = ((referenceMewaMale - yearDiff - 1 + 999) % 9) + 1;
  } else {
    // Females count up: each year, mewa increases by 1
    mewa = ((referenceMewaMale + yearDiff - 1 + 999) % 9) + 1;
  }

  return mewa;
}

/**
 * Get the annual Mewa for a given Tibetan year.
 * The annual Mewa cycles 9→8→7…1→9 starting from a reference year.
 * @param {number} tibetanYear
 * @returns {number} 1–9
 */
function getAnnualMewa(tibetanYear) {
  // Reference: Tibetan year 2144 = annual Mewa 9
  const ref = 2144;
  const refMewa = 9;
  const diff = tibetanYear - ref;
  return ((refMewa - diff - 1 + 999 * 9) % 9) + 1;
}

// ─── 8 Parkha (trigrams) ─────────────────────────────────────────────────────

/**
 * The 8 Parkha derive from the Chinese Ba Gua (I Ching trigrams).
 * Each represents an element, direction, family member role, and life domain.
 */
const PARKHA = {
  Khen: {
    name: 'Khen',
    tibetan: 'ཁེན',
    symbol: '☰',
    lines: [1, 1, 1], // solid, solid, solid (yang)
    element: 'Iron',
    direction: 'Northwest',
    family: 'Father',
    quality: 'Heaven, creative force, leadership',
    body: 'Head',
    season: 'Late autumn',
  },
  Khon: {
    name: 'Khon',
    tibetan: 'ཁོན',
    symbol: '☷',
    lines: [0, 0, 0], // broken, broken, broken (yin)
    element: 'Earth',
    direction: 'Southwest',
    family: 'Mother',
    quality: 'Earth, receptive, nurturing',
    body: 'Abdomen',
    season: 'Late summer',
  },
  Zin: {
    name: 'Zin',
    tibetan: 'གཟིན',
    symbol: '☳',
    lines: [1, 0, 0],
    element: 'Wood',
    direction: 'East',
    family: 'Eldest son',
    quality: 'Thunder, arousing, initiative',
    body: 'Feet',
    season: 'Spring',
  },
  Zon: {
    name: 'Zon',
    tibetan: 'གཟོན',
    symbol: '☴',
    lines: [0, 1, 1],
    element: 'Wood',
    direction: 'Southeast',
    family: 'Eldest daughter',
    quality: 'Wind, gentle, penetrating',
    body: 'Thighs',
    season: 'Late spring',
  },
  Kham: {
    name: 'Kham',
    tibetan: 'ཁམས',
    symbol: '☵',
    lines: [0, 1, 0],
    element: 'Water',
    direction: 'North',
    family: 'Middle son',
    quality: 'Water, abysmal, danger',
    body: 'Ears',
    season: 'Winter',
  },
  Khen2: {
    name: 'Ken',
    tibetan: 'རྐན',
    symbol: '☶',
    lines: [1, 0, 0],
    element: 'Earth',
    direction: 'Northeast',
    family: 'Youngest son',
    quality: 'Mountain, keeping still, meditation',
    body: 'Hands',
    season: 'Late winter',
  },
  Li: {
    name: 'Li',
    tibetan: 'ལི',
    symbol: '☲',
    lines: [1, 0, 1],
    element: 'Fire',
    direction: 'South',
    family: 'Middle daughter',
    quality: 'Fire, clinging, clarity',
    body: 'Eyes',
    season: 'Summer',
  },
  Da: {
    name: 'Da',
    tibetan: 'ད་',
    symbol: '☱',
    lines: [0, 1, 1],
    element: 'Iron',
    direction: 'West',
    family: 'Youngest daughter',
    quality: 'Lake, joyful, pleasure',
    body: 'Mouth',
    season: 'Autumn',
  },
};

const PARKHA_LIST = ['Khen', 'Khon', 'Zin', 'Zon', 'Kham', 'Khen2', 'Li', 'Da'];

/**
 * Get birth Parkha from Tibetan birth year and gender.
 * @param {number} tibetanBirthYear
 * @param {'male'|'female'} gender
 * @returns {string} Parkha name
 */
function getBirthParkha(tibetanBirthYear, gender) {
  // Reference: Tibetan year 2144 = Li for males, Kham for females
  const refYear = 2144;
  const refMaleIdx = 6; // Li is index 6
  const refFemaleIdx = 4; // Kham is index 4

  const yearDiff = tibetanBirthYear - refYear;

  let idx;
  if (gender === 'male') {
    idx = ((refMaleIdx - yearDiff) % 8 + 8) % 8;
  } else {
    idx = ((refFemaleIdx + yearDiff) % 8 + 8) % 8;
  }

  return PARKHA_LIST[idx];
}

// ─── 12 Animal signs ─────────────────────────────────────────────────────────

const ANIMALS = {
  Mouse:   { tib: 'བྱི་བ', element: 'Water', gender: 'Female', number: 1, allies: ['Dragon', 'Monkey'], enemy: 'Horse' },
  Ox:      { tib: 'གླང',   element: 'Earth',  gender: 'Female', number: 2, allies: ['Snake', 'Bird'],    enemy: 'Sheep' },
  Tiger:   { tib: 'སྟག',   element: 'Wood',   gender: 'Male',   number: 3, allies: ['Horse', 'Dog'],     enemy: 'Monkey' },
  Hare:    { tib: 'ཡོས',   element: 'Wood',   gender: 'Female', number: 4, allies: ['Sheep', 'Pig'],     enemy: 'Bird' },
  Dragon:  { tib: 'འབྲུག', element: 'Earth',  gender: 'Male',   number: 5, allies: ['Monkey', 'Mouse'],  enemy: 'Dog' },
  Snake:   { tib: 'སྦྲུལ', element: 'Fire',   gender: 'Female', number: 6, allies: ['Bird', 'Ox'],       enemy: 'Pig' },
  Horse:   { tib: 'རྟ',    element: 'Fire',   gender: 'Male',   number: 7, allies: ['Dog', 'Tiger'],      enemy: 'Mouse' },
  Sheep:   { tib: 'ལུག',   element: 'Earth',  gender: 'Female', number: 8, allies: ['Pig', 'Hare'],       enemy: 'Ox' },
  Monkey:  { tib: 'སྤྲེལ', element: 'Iron',   gender: 'Male',   number: 9, allies: ['Mouse', 'Dragon'],  enemy: 'Tiger' },
  Bird:    { tib: 'བྱ',    element: 'Iron',   gender: 'Female', number: 10, allies: ['Ox', 'Snake'],     enemy: 'Hare' },
  Dog:     { tib: 'ཁྱི',   element: 'Earth',  gender: 'Male',   number: 11, allies: ['Tiger', 'Horse'],  enemy: 'Dragon' },
  Pig:     { tib: 'ཕག',    element: 'Water',  gender: 'Male',   number: 12, allies: ['Hare', 'Sheep'],   enemy: 'Snake' },
};

const ANIMAL_ORDER = ['Mouse','Ox','Tiger','Hare','Dragon','Snake','Horse','Sheep','Monkey','Bird','Dog','Pig'];

/**
 * Get birth animal from Tibetan birth year.
 * @param {number} tibetanYear
 * @returns {string} animal name
 */
function getBirthAnimal(tibetanYear) {
  // Tibetan year 2127 (2000 CE) = Dragon year
  const refYear = 2127;
  const refAnimalIdx = 4; // Dragon
  const diff = tibetanYear - refYear;
  const idx = ((refAnimalIdx + diff) % 12 + 12) % 12;
  return ANIMAL_ORDER[idx];
}

// ─── Element interactions ─────────────────────────────────────────────────────

/**
 * Five-element relationships determine compatibility and conflict.
 * Generating (mother-child): Wood→Fire→Earth→Iron→Water→Wood
 * Overcoming (controlling): Wood→Earth, Earth→Water, Water→Fire, Fire→Iron, Iron→Wood
 */
const ELEMENT_RELATIONS = {
  Wood:  { generates: 'Fire',  overcomes: 'Earth', generatedBy: 'Water', overcomeBy: 'Iron' },
  Fire:  { generates: 'Earth', overcomes: 'Iron',  generatedBy: 'Wood',  overcomeBy: 'Water' },
  Earth: { generates: 'Iron',  overcomes: 'Water', generatedBy: 'Fire',  overcomeBy: 'Wood' },
  Iron:  { generates: 'Water', overcomes: 'Wood',  generatedBy: 'Earth', overcomeBy: 'Fire' },
  Water: { generates: 'Wood',  overcomes: 'Fire',  generatedBy: 'Iron',  overcomeBy: 'Earth' },
};

/**
 * Calculate element compatibility between two people or a person and a year.
 * @param {string} elemA
 * @param {string} elemB
 * @returns {{ relationship: string, quality: 'excellent'|'good'|'neutral'|'challenging'|'difficult' }}
 */
function getElementCompatibility(elemA, elemB) {
  if (elemA === elemB) return { relationship: 'Same element — harmony', quality: 'good' };
  if (ELEMENT_RELATIONS[elemA].generates === elemB) return { relationship: `${elemA} generates ${elemB}`, quality: 'excellent' };
  if (ELEMENT_RELATIONS[elemB].generates === elemA) return { relationship: `${elemB} generates ${elemA}`, quality: 'good' };
  if (ELEMENT_RELATIONS[elemA].overcomes === elemB) return { relationship: `${elemA} overcomes ${elemB}`, quality: 'challenging' };
  if (ELEMENT_RELATIONS[elemB].overcomes === elemA) return { relationship: `${elemB} overcomes ${elemA}`, quality: 'difficult' };
  return { relationship: 'Neutral', quality: 'neutral' };
}

// ─── 5 Life force energies ────────────────────────────────────────────────────

/**
 * Each person's energies (Sok, Lü, Wangthang, Lungta, La) are calculated
 * from their birth Mewa and the current year's Mewa.
 *
 * Energy level: strong (2), medium (1), weak (0) based on element interaction.
 */
function getLifeEnergies(birthMewa, annualMewa) {
  const birth = MEWA[birthMewa];
  const annual = MEWA[annualMewa];
  const compat = getElementCompatibility(birth.element, annual.element);

  const baseLevel = compat.quality === 'excellent' ? 'Strong'
    : compat.quality === 'good' ? 'Good'
    : compat.quality === 'neutral' ? 'Moderate'
    : compat.quality === 'challenging' ? 'Weak'
    : 'Very weak';

  return {
    sok: { name: 'Sok (life force)', level: baseLevel, description: 'Vitality and longevity energy' },
    lu: { name: 'Lü (health)', level: baseLevel, description: 'Physical health and body strength' },
    wangthang: { name: 'Wangthang (power)', level: baseLevel, description: 'Personal power and influence' },
    lungta: { name: 'Lungta (wind horse)', level: baseLevel, description: 'Fortune, confidence, and success' },
    la: { name: 'La (soul)', level: baseLevel, description: 'Soul essence — protection needed during weak years' },
    elementRelation: compat,
  };
}

// ─── Tshe-lha: 5-quality daily cycle ─────────────────────────────────────────

/**
 * The Tshe-lha system divides the 30-day lunar month into five groups of six.
 * Each group has a named quality — effectively the "life stage" of that part
 * of the month. Source: Men-Tsee-Khang almanac / StudyBuddhism.com glossary.
 *
 * Tibetan names confirmed against: StudyBuddhism.com Tibetan Astrology glossary.
 */
const TSHE_LHA = [
  {
    id: 'dga',
    nameTib: 'དགའ་',
    nameEng: 'Joy',
    wylie: "dga'",
    altName: 'Byis-pa',
    quality: 'auspicious',
    desc: 'Day of joy and new beginnings. Favorable for starting ventures, beginning projects, and practice.',
    days: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'bzang',
    nameTib: 'བཟང་',
    nameEng: 'Excellence',
    wylie: 'bzang',
    altName: 'Gzhon-nu',
    quality: 'auspicious',
    desc: 'Day of excellence and vitality. Good for spiritual practice, study, and positive activities.',
    days: [7, 8, 9, 10, 11, 12],
  },
  {
    id: 'rgyal',
    nameTib: 'རྒྱལ་',
    nameEng: 'Triumphant',
    wylie: 'rgyal',
    altName: 'Lang-tsho',
    quality: 'very_auspicious',
    desc: 'Most auspicious quality in the cycle. Ideal for important ceremonies, major decisions, and all virtuous activity.',
    days: [13, 14, 15, 16, 17, 18],
  },
  {
    id: 'rgan',
    nameTib: 'རྒན་',
    nameEng: 'Declining',
    wylie: 'rgan',
    altName: 'Stong-ba',
    quality: 'neutral',
    desc: 'Day of completion. Good for finishing things rather than starting new ones.',
    days: [19, 20, 21, 22, 23, 24],
  },
  {
    id: 'nub',
    nameTib: 'ནུབ་',
    nameEng: 'Setting',
    wylie: 'nub',
    altName: 'Shi-rdzogs',
    quality: 'inauspicious',
    desc: 'Most inauspicious quality. Avoid major new activities; good for clearing and purification practices.',
    days: [25, 26, 27, 28, 29, 30],
  },
];

/**
 * Get the Tshe-lha (lunar date divine quality) for a Tibetan day number.
 * @param {number} tibetanDay - 1–30
 * @returns {object} one of the TSHE_LHA entries
 */
function getTsheLha(tibetanDay) {
  const idx = Math.min(Math.floor((tibetanDay - 1) / 6), 4);
  return TSHE_LHA[idx];
}

// ─── Ceremony / practice day markers ─────────────────────────────────────────

/**
 * Fixed monthly ceremony days recognized across Tibetan Buddhism.
 * Day numbers are Tibetan lunar dates (1-30).
 */
const CEREMONY_DAY_MAP = {
  1:  [{ id: 'new_month',  name: 'New Month Day',     nameTib: 'ཚེས་གཅིག',      desc: 'First day of the lunar month.' }],
  8:  [{ id: 'medicine',   name: 'Medicine Buddha',   nameTib: 'སྨན་བླ།',        desc: 'Auspicious for healing practices and Medicine Buddha puja.' }],
  10: [{ id: 'guru',       name: 'Guru Rinpoche Day', nameTib: 'ཚེས་བཅུ།',      desc: '10th day of Guru Padmasambhava. Tsog offerings are made.' }],
  15: [
    { id: 'full_moon', name: 'Full Moon',  nameTib: 'ཟླ་གང།',    desc: 'Full moon. Major merit multiplier — 100 million times for all actions.' },
    { id: 'sojong',    name: 'Sojong',     nameTib: 'གསོ་སྦྱོང།', desc: 'Sojong — monks and nuns restore their vows. Purification ceremony.' },
  ],
  25: [{ id: 'dakini',     name: 'Dakini Day',        nameTib: 'མཁའ་འགྲོ།',     desc: '25th day of the Dakinis. Tsog offerings and Vajrayana practices.' }],
  29: [{ id: 'protector',  name: 'Protector Day',     nameTib: 'ཆོས་སྐྱོང།',    desc: 'Day of the Dharma Protectors. Protector puja and offerings.' }],
  30: [
    { id: 'new_moon',  name: 'New Moon',   nameTib: 'ཟླ་གསར།',   desc: 'New moon. Major merit multiplier — 100 million times for all actions.' },
    { id: 'sojong',    name: 'Sojong',     nameTib: 'གསོ་སྦྱོང།', desc: 'Sojong — monks and nuns restore their vows. Purification ceremony.' },
  ],
};

/**
 * Get ceremony / practice markers for a Tibetan day number.
 * @param {number} tibetanDay - 1–30
 * @returns {Array} array of ceremony objects (empty if none)
 */
function getCeremonyDays(tibetanDay) {
  return CEREMONY_DAY_MAP[tibetanDay] || [];
}

// ─── Auspicious day calculation ───────────────────────────────────────────────

/**
 * Key auspicious days in the Tibetan lunar month.
 * These are recognized across all schools.
 */
const MONTHLY_SPECIAL_DAYS = {
  1:  { type: 'auspicious', label: 'New year / first day', multiplier: 10 },
  8:  { type: 'auspicious', label: 'Medicine Buddha day', multiplier: 10 },
  10: { type: 'auspicious', label: 'Guru Rinpoche day (Drukpa/Nyingma)', multiplier: 10, schools: ['drukpa', 'nyingma', 'kagyu'] },
  15: { type: 'holy',       label: 'Full moon — Tara day', multiplier: 100 },
  25: { type: 'auspicious', label: 'Dakini day', multiplier: 10, schools: ['drukpa', 'nyingma', 'kagyu'] },
  29: { type: 'auspicious', label: 'Dharmapala day', multiplier: 10 },
  30: { type: 'holy',       label: 'New moon — Shakyamuni day', multiplier: 100 },
};

/**
 * Inauspicious days (general — varies by tradition).
 * These are days considered unfavorable for starting new ventures.
 */
const INAUSPICIOUS_DAYS = new Set([9, 17, 19, 23]);

/**
 * Get the day quality for a Tibetan day number.
 * @param {number} tibetanDay - 1–30
 * @param {string[]} selectedSchools - user's selected schools
 * @returns {{ quality: 'holy'|'auspicious'|'neutral'|'inauspicious', label: string, multiplier: number }}
 */
function getDayQuality(tibetanDay, selectedSchools = ['all']) {
  const special = MONTHLY_SPECIAL_DAYS[tibetanDay];

  if (special) {
    // Check if this day applies to user's schools
    if (!special.schools || selectedSchools.includes('all') ||
        special.schools.some(s => selectedSchools.includes(s))) {
      return {
        quality: special.type,
        label: special.label,
        multiplier: special.multiplier,
      };
    }
  }

  if (INAUSPICIOUS_DAYS.has(tibetanDay)) {
    return { quality: 'inauspicious', label: 'Generally unfavorable', multiplier: 1 };
  }

  return { quality: 'neutral', label: '', multiplier: 1 };
}

// ─── Birth chart ──────────────────────────────────────────────────────────────

/**
 * Generate a complete birth chart from a Tibetan birth date.
 * @param {number} tibetanYear
 * @param {'male'|'female'} gender
 * @returns {BirthChart}
 */
function getBirthChart(tibetanYear, gender) {
  const animal = getBirthAnimal(tibetanYear);
  const mewa = getBirthMewa(tibetanYear, gender);
  const parkha = getBirthParkha(tibetanYear, gender);
  const animalData = ANIMALS[animal];

  // Element from the year cycle (2 years per element)
  const yearInCycle = ((tibetanYear - 901) % 60 + 60) % 60;
  const elementIdx = Math.floor((yearInCycle % 10) / 2);
  const elements = ['Wood', 'Fire', 'Earth', 'Iron', 'Water'];
  const element = elements[elementIdx];

  return {
    animal,
    animalTibetan: animalData.tib,
    element,
    mewa,
    mewaData: MEWA[mewa],
    parkha,
    parkhaData: PARKHA[parkha] || PARKHA[PARKHA_LIST[0]],
    gender,
    tibetanYear,
    allies: animalData.allies,
    enemy: animalData.enemy,
    favorableDays: MEWA[mewa]?.favorable || [],
    summary: `${element} ${animal} — Mewa ${mewa} (${MEWA[mewa].color}) — ${parkha} Parkha`,
  };
}

// ─── Public API ───────────────────────────────────────────────────────────────

module.exports = {
  MEWA,
  MEWA_SQUARE,
  PARKHA,
  PARKHA_LIST,
  ANIMALS,
  ANIMAL_ORDER,
  ELEMENT_RELATIONS,
  TSHE_LHA,
  CEREMONY_DAY_MAP,
  getBirthMewa,
  getAnnualMewa,
  getBirthParkha,
  getBirthAnimal,
  getElementCompatibility,
  getLifeEnergies,
  getDayQuality,
  getTsheLha,
  getCeremonyDays,
  getBirthChart,
  MONTHLY_SPECIAL_DAYS,
};
