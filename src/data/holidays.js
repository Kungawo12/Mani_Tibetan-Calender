/**
 * Mani Tibetan Calendar — Holiday Database
 *
 * All major Tibetan Buddhist holidays defined by their Tibetan lunar date,
 * tagged by school so the app can filter by the user's tradition.
 *
 * Format:
 *   month:   Tibetan lunar month (1–12)
 *   day:     Tibetan lunar day (1–30)
 *   schools: which traditions observe this ('all' means universal)
 *   regions: which geographic regions observe this ('all' means everywhere)
 *            values: 'all' | 'tibet' | 'bhutan' | 'nepal' | 'ladakh'
 *   multiplier: karma multiplier on this day (per Tibetan Buddhist belief)
 *   type: 'duchen' | 'losar' | 'practice' | 'political' | 'cultural' | 'fasting'
 */

const HOLIDAYS = [

  // ─── Universal (all schools) ─────────────────────────────────────────────

  {
    id: 'losar',
    name: 'Losar — Tibetan New Year',
    nameTib: 'ལོ་གསར',
    month: 1, day: 1,
    duration: 3,
    schools: ['all'],
    regions: ['all'],
    type: 'losar',
    multiplier: 10,
    description: 'The most important Tibetan festival. The new year begins on the 1st day of the 1st lunar month. Tibetans clean their homes, make offerings, hang prayer flags, and eat guthuk (noodle soup) and khapse (fried biscuits).',
    practices: ['Home cleaning', 'Prayer flag hanging', 'Butter lamp offerings', 'Guthuk meal', 'Losar prayers'],
  },

  {
    id: 'monlam',
    name: 'Monlam — Great Prayer Festival',
    nameTib: 'སྨོན་ལམ་ཆེན་མོ',
    month: 1, day: 4,
    duration: 15,
    schools: ['gelug', 'all'],
    regions: ['all'],
    type: 'practice',
    multiplier: 10,
    description: 'A 15-day prayer festival established by Je Tsongkhapa in 1409. Traditionally held in Lhasa, now celebrated at Ganden Monastery in exile.',
    practices: ['Mass prayer assemblies', 'Debate', 'Torma offerings'],
  },

  {
    id: 'chunga_choepa',
    name: 'Butter Lamp Festival',
    nameTib: 'ཆུ་བཞི་ཆོས་པ',
    month: 1, day: 15,
    schools: ['all'],
    regions: ['all'],
    type: 'practice',
    multiplier: 100,
    description: 'Full moon of the 1st month. Butter lamp offerings are made throughout the night to commemorate Je Tsongkhapa\'s passing into parinirvana (for Gelug) and to celebrate the Buddha\'s victory over demons.',
    practices: ['Butter lamp offerings', 'Night vigil prayers'],
  },

  {
    id: 'saga_dawa_month',
    name: 'Saga Dawa — Holy Month',
    nameTib: 'ས་ག་ཟླ་བ',
    month: 4, day: 1,
    duration: 30,
    schools: ['all'],
    regions: ['all'],
    type: 'practice',
    multiplier: 100,
    description: 'The 4th lunar month — holiest month of the year. Commemorates the birth, enlightenment, and parinirvana of Buddha Shakyamuni. Merit of actions is multiplied throughout the entire month.',
    practices: ['Vegetarianism', 'Extra merit-making', 'Pilgrimage', 'Kangyur recitation'],
  },

  {
    id: 'saga_dawa_duchen',
    name: 'Saga Dawa Düchen',
    nameTib: 'ས་ག་ཟླ་བའི་དུས་ཆེན',
    month: 4, day: 15,
    schools: ['all'],
    regions: ['all'],
    type: 'duchen',
    multiplier: 10000000, // 10 million
    description: 'The most sacred day of the year. Full moon of the 4th month — commemorates simultaneously the birth, enlightenment, and parinirvana of Shakyamuni Buddha. One of the four major Düchen days when the effects of all actions are multiplied 10 million times.',
    practices: ['All-day meditation', 'Circumambulation', 'Vegetarianism', 'Generous giving', 'Avoid negative actions'],
  },

  {
    id: 'chokhor_duchen',
    name: 'Chokhor Düchen — Turning the Wheel',
    nameTib: 'ཆོས་འཁོར་དུས་ཆེན',
    month: 6, day: 4,
    schools: ['all'],
    regions: ['all'],
    type: 'duchen',
    multiplier: 10000000,
    description: 'Commemorates Buddha Shakyamuni\'s first teaching — the First Turning of the Wheel of Dharma at Sarnath. One of the four great Düchen days.',
    practices: ['Dharma study', 'Teachings', 'Butter lamp offerings'],
  },

  {
    id: 'zamling_chisang',
    name: 'Zamling Chisang — Universal Prayer Day',
    nameTib: 'ཟམ་གླིང་སྤྱི་བསང',
    month: 5, day: 15,
    schools: ['all'],
    regions: ['all'],
    type: 'cultural',
    multiplier: 10,
    description: 'Universal Prayer Day. Tibetans make incense offerings, raise prayer flags, and pray for world peace. Celebrated across all Himalayan Buddhist regions.',
    practices: ['Incense offering', 'Prayer flag raising', 'World peace prayers'],
  },

  {
    id: 'lhabab_duchen',
    name: 'Lhabab Düchen — Buddha\'s Descent',
    nameTib: 'ལྷ་བབ་དུས་ཆེན',
    month: 9, day: 22,
    schools: ['all'],
    regions: ['all'],
    type: 'duchen',
    multiplier: 10000000,
    description: 'Commemorates Buddha\'s descent from the Heaven of Thirty-Three after teaching his mother the Dharma. One of the four great Düchen days. Effects of all actions multiplied 10 million times.',
    practices: ['Prayers', 'Merit-making', 'Lamp offerings', 'Avoid negative actions'],
  },

  {
    id: 'ganden_ngachu',
    name: 'Ganden Ngachu — Tsongkhapa Day',
    nameTib: 'དགའ་ལྡན་ལྔ་མཆོད',
    month: 10, day: 25,
    schools: ['gelug', 'all'],
    regions: ['all'],
    type: 'practice',
    multiplier: 10000000,
    description: 'Anniversary of Je Tsongkhapa\'s parinirvana — founder of the Gelug school. Thousands of butter lamps are lit on rooftops and in monasteries on the 25th day of the 10th month.',
    practices: ['Butter lamp offerings (25 lamps)', 'Tsongkhapa prayers', 'Monastery gatherings'],
  },

  // ─── Political / national days ────────────────────────────────────────────

  {
    id: 'tibetan_uprising_day',
    name: 'Tibetan Uprising Day',
    nameTib: 'བོད་ལངས་པར་གཏོལ་བའི་ཉིན་མོ',
    gregorianMonth: 3, gregorianDay: 10,
    schools: ['all'],
    regions: ['all'],
    type: 'political',
    multiplier: 1,
    description: 'Commemorates the 1959 Tibetan uprising against Chinese occupation. Observed by Tibetan communities worldwide with demonstrations, prayers, and cultural events.',
    practices: ['Prayers for Tibet', 'Cultural gatherings', 'Demonstrations'],
  },

  {
    id: 'dalai_lama_birthday',
    name: 'His Holiness the Dalai Lama\'s Birthday',
    gregorianMonth: 7, gregorianDay: 6,
    schools: ['all'],
    regions: ['all'],
    type: 'cultural',
    multiplier: 10,
    description: 'Birthday of His Holiness the 14th Dalai Lama, Tenzin Gyatso (born July 6, 1935). Celebrated with prayers, cultural events, and wishes for his long life.',
    practices: ['Long-life prayers', 'Cultural celebrations'],
  },

  {
    id: 'tibetan_democracy_day',
    name: 'Tibetan Democracy Day',
    gregorianMonth: 9, gregorianDay: 2,
    schools: ['all'],
    regions: ['all'],
    type: 'political',
    multiplier: 1,
    description: 'Commemorates the establishment of the first Tibetan Parliament in exile in 1960.',
    practices: ['Cultural events', 'Speeches'],
  },

  // ─── Kagyu-specific ──────────────────────────────────────────────────────

  {
    id: 'kagyu_monlam',
    name: 'Kagyu Monlam',
    month: 1, day: 8,
    duration: 7,
    schools: ['kagyu'],
    regions: ['all'],
    type: 'practice',
    multiplier: 10,
    description: 'Major Kagyu prayer festival held annually in Bodh Gaya. Organized by the Karmapa lineage.',
    practices: ['Mass prayers', 'Puja ceremonies', 'Green Tara prayers'],
  },

  {
    id: 'guru_rinpoche_day',
    name: 'Guru Rinpoche Day',
    nameTib: 'གུ་རུ་རིན་པོ་ཆེའི་ཉིན་མོ',
    month: 1, day: 10,
    monthlyRecurrence: true,
    schools: ['nyingma', 'kagyu', 'drukpa'],
    regions: ['all'],
    type: 'practice',
    multiplier: 10,
    description: 'The 10th lunar day each month is Guru Rinpoche (Padmasambhava) day. Especially important for Nyingma and Kagyu practitioners. Tsok (feast) offerings are made.',
    practices: ['Tsok offering', 'Guru Rinpoche prayers', 'Vajrakilaya puja'],
  },

  {
    id: 'dakini_day',
    name: 'Dakini Day',
    nameTib: 'མཁའ་འགྲོ་མའི་ཉིན་མོ',
    month: 1, day: 25,
    monthlyRecurrence: true,
    schools: ['nyingma', 'kagyu', 'drukpa', 'sakya'],
    regions: ['all'],
    type: 'practice',
    multiplier: 10,
    description: 'The 25th lunar day each month is Dakini day. Feast (tsok) offerings are made to the Dakinis — enlightened feminine energies.',
    practices: ['Tsok offering', 'Dakini prayers', 'Chod practice'],
  },

  // ─── Sakya-specific ──────────────────────────────────────────────────────

  {
    id: 'sakya_founding',
    name: 'Sakya Monastery Founding Anniversary',
    month: 8, day: 14,
    schools: ['sakya'],
    regions: ['all'],
    type: 'cultural',
    multiplier: 10,
    description: 'Anniversary of the founding of Sakya Monastery in 1073 CE by Khön Könchok Gyalpo.',
    practices: ['Special pujas', 'Teachings from Sakya Trizin'],
  },

  // ─── Nyingma-specific ────────────────────────────────────────────────────

  {
    id: 'nyingma_monlam',
    name: 'Nyingma Monlam',
    month: 1, day: 1,
    duration: 8,
    schools: ['nyingma'],
    regions: ['all'],
    type: 'practice',
    multiplier: 10,
    description: 'Nyingma prayer festival held in Bodh Gaya. Features Vajrakilaya and other major Nyingma ritual practices.',
    practices: ['Vajrakilaya puja', 'Mass prayers'],
  },

  // ─── Gelug-specific ──────────────────────────────────────────────────────

  {
    id: 'je_tsongkhapa_birthday',
    name: 'Je Tsongkhapa\'s Birthday',
    month: 10, day: 25,
    schools: ['gelug'],
    regions: ['all'],
    type: 'practice',
    multiplier: 1000,
    description: 'Birthday of Je Tsongkhapa (1357–1419), founder of the Gelug school. Coincides with Ganden Ngachu.',
    practices: ['Butter lamp offerings', 'Tsongkhapa prayers'],
  },

  // ─── Bon-specific ────────────────────────────────────────────────────────

  {
    id: 'bon_losar',
    name: 'Bon New Year',
    month: 1, day: 1,
    schools: ['bon'],
    regions: ['all'],
    type: 'losar',
    multiplier: 10,
    description: 'Bon New Year celebration. The Bon tradition follows similar lunar calendar conventions with distinct deities and practices.',
    practices: ['Bon prayers', 'Rituals for earth spirits', 'Sang (incense) offering'],
  },

  {
    id: 'shenlha_okar_day',
    name: 'Shenlha Okar Day',
    month: 1, day: 8,
    monthlyRecurrence: true,
    schools: ['bon'],
    regions: ['all'],
    type: 'practice',
    multiplier: 10,
    description: 'The 8th lunar day each month dedicated to Shenlha Okar, the principal deity of Bon — equivalent to Medicine Buddha in Bon tradition.',
    practices: ['Shenlha Okar prayers', 'Healing rituals'],
  },

  // ─── Bhutan-specific ─────────────────────────────────────────────────

  {
    id: 'zhabdrung_kuchoe',
    name: 'Zhabdrung Kuchoe',
    nameTib: 'ཞབས་དྲུང་འཁྲུངས་སྐར',
    month: 3, day: 10,
    schools: ['drukpa'],
    regions: ['bhutan'],
    type: 'practice',
    multiplier: 10,
    description: 'Death anniversary of Zhabdrung Ngawang Namgyel (1594–1651), the Tibetan Buddhist lama who unified Bhutan as a nation. Born in Tibet, he fled to Bhutan after a dispute over the throne of Ralung Monastery and established the Drukpa Kagyu tradition as the state religion. He built the dzong (fortress-monastery) system that still defines Bhutanese architecture. His death was kept secret for over 50 years to maintain political stability. Observed throughout Bhutan with prayers and ceremonies in all major dzongs.',
    practices: ['Prayers in dzongs', 'Offerings', 'Drukpa Kagyu ceremonies'],
  },

  {
    id: 'blessed_rainy_day',
    name: 'Blessed Rainy Day — Thrue Bab',
    nameTib: 'ཐྲུ་རབ',
    month: 6, day: 23,
    schools: ['all'],
    regions: ['bhutan'],
    type: 'cultural',
    multiplier: 10,
    description: 'Thrue Bab marks the end of the monsoon season and the start of autumn in Bhutan. According to tradition, blessed rainwater falls on this day, purifying the earth of the spirits that have been active during the summer months. Bhutanese people traditionally bathe in rivers and streams on this day to cleanse themselves and receive blessings. The day also marks the safe emergence from the rainy season, when harmful insects and spirits are believed to return underground, making outdoor activities and travel auspicious again.',
    practices: ['River bathing', 'Purification rituals', 'Autumn harvest preparation'],
  },

  {
    id: 'paro_tsechu',
    name: 'Paro Tsechu',
    nameTib: 'སྤ་རོ་ཚེས་བཅུ',
    month: 2, day: 10,
    duration: 5,
    schools: ['drukpa'],
    regions: ['bhutan'],
    type: 'practice',
    multiplier: 10,
    description: 'Paro Tsechu is one of Bhutan\'s most celebrated annual festivals, held at Paro Dzong over five days. "Tsechu" means "10th day" — these festivals are held on and around the 10th of a lunar month in honor of Guru Rinpoche (Padmasambhava), who is believed to have visited Bhutan and tamed the local spirits. The highlight is the unfurling of the Thongdrel — a massive sacred thangka (scroll painting) — at dawn on the final day. Viewing the Thongdrel is believed to cleanse the viewer of sins and plant seeds of liberation. The festival also features elaborate cham (sacred masked dances) depicting Guru Rinpoche\'s deeds.',
    practices: ['Cham masked dances', 'Thongdrel viewing', 'Offerings', 'Tsok feast'],
  },

  {
    id: 'thimphu_tsechu',
    name: 'Thimphu Tsechu',
    nameTib: 'ཐིམ་ཕུག་ཚེས་བཅུ',
    month: 8, day: 10,
    duration: 3,
    schools: ['drukpa'],
    regions: ['bhutan'],
    type: 'practice',
    multiplier: 10,
    description: 'The Thimphu Tsechu is the largest religious festival in Bhutan\'s capital, held annually at the Tashichho Dzong over three days. Established by the Zhabdrung Ngawang Namgyel in the 17th century, the festival honors Guru Rinpoche through sacred cham dances performed by monks. Each dance has a specific spiritual meaning — some depict the defeat of demons, others the judgment of the dead, and others the life of Guru Rinpoche. The dances are considered religious practice for performers and viewers alike, and attendance is believed to accumulate merit.',
    practices: ['Cham masked dances', 'Prayers at Tashichho Dzong', 'Offerings'],
  },

  {
    id: 'punakha_dromchoe',
    name: 'Punakha Dromchoe',
    nameTib: 'སྤུ་ན་ཁ་འགྲོམ་ཆོས',
    month: 1, day: 13,
    duration: 3,
    schools: ['drukpa'],
    regions: ['bhutan'],
    type: 'practice',
    multiplier: 10,
    description: 'Punakha Dromchoe commemorates the 17th-century battle in which the Zhabdrung Ngawang Namgyel defeated a Tibetan-Mongol invasion force at Punakha Dzong in 1639. The festival reenacts the victory with a procession of monks and lay people in elaborate costumes, followed by cham dances. It is held at Punakha Dzong — the winter capital of the ancient Bhutanese government and the most architecturally magnificent dzong in the country, built at the confluence of two rivers. The festival reinforces the deep connection between the Drukpa Kagyu school and Bhutanese national identity.',
    practices: ['Battle reenactment procession', 'Cham dances', 'Prayers at Punakha Dzong'],
  },

  {
    id: 'bhutan_national_day',
    name: 'Bhutan National Day',
    gregorianMonth: 12, gregorianDay: 17,
    schools: ['all'],
    regions: ['bhutan'],
    type: 'cultural',
    multiplier: 1,
    description: 'Bhutan National Day marks the establishment of the Wangchuck dynasty and the unification of Bhutan as a hereditary monarchy on December 17, 1907. On this date, Ugyen Wangchuck was unanimously elected as the first hereditary King of Bhutan. Prior to this, Bhutan was governed jointly by a secular druk desi (administrative leader) and a spiritual Je Khenpo (chief abbot). Celebrated with ceremonies, cultural performances, and prayers for the royal family and the nation.',
    practices: ['National ceremonies', 'Cultural performances', 'Prayers for the king'],
  },

  {
    id: 'bhutan_coronation_day',
    name: 'Bhutan Coronation Day',
    gregorianMonth: 11, gregorianDay: 1,
    schools: ['all'],
    regions: ['bhutan'],
    type: 'cultural',
    multiplier: 1,
    description: 'Marks the coronation of His Majesty King Jigme Khesar Namgyel Wangchuck, the fifth Druk Gyalpo (Dragon King), on November 1, 2008. He is the world\'s youngest head of state at the time of his coronation and is widely loved by the Bhutanese people. The day is celebrated with thanksgiving prayers, cultural events, and offerings for the long life and prosperity of the king.',
    practices: ['Long-life prayers', 'Cultural events', 'National celebrations'],
  },

  // ─── Nepal-specific ───────────────────────────────────────────────────

  {
    id: 'tamang_lhosar',
    name: 'Tamang Lhosar — Tamang New Year',
    month: 11, day: 1,
    schools: ['all'],
    regions: ['nepal'],
    type: 'losar',
    multiplier: 10,
    description: 'Tamang Lhosar is the New Year of the Tamang people — one of the largest indigenous nationalities of Nepal, with deep roots in Tibetan Buddhism. The Tamang follow their own lunar calendar tradition, and their Lhosar falls approximately one month before Tibetan Losar. The festival honors Dorje Chang (Vajradhara) and involves community feasting, traditional Tamang Selo music and dancing, prayer flag raising, and visits to local gompas. The Tamang homeland centers on the hills surrounding the Kathmandu Valley and the Langtang, Helambu, and Rolwaling regions.',
    practices: ['Prayer flag raising', 'Community feasting', 'Tamang Selo dancing', 'Gompa prayers'],
  },

  {
    id: 'gurung_lhosar',
    name: 'Tamu Lhosar — Gurung New Year',
    month: 10, day: 15,
    schools: ['all'],
    regions: ['nepal'],
    type: 'losar',
    multiplier: 10,
    description: 'Tamu Lhosar is the New Year of the Gurung (Tamu) people of Nepal, celebrated on the full moon of the 10th lunar month. The Gurung are concentrated in the Annapurna and Manaslu regions and are famous as Gurkha soldiers. Their calendar follows a unique 12-animal cycle similar to but distinct from the Tibetan system. Celebrations include traditional Ghatu and Sorathi dances, offerings to ancestors, and community gatherings. The Gurung are Buddhist with some pre-Buddhist Bon influences.',
    practices: ['Traditional dances', 'Ancestor offerings', 'Community feasts'],
  },

  {
    id: 'sherpa_lhosar',
    name: 'Sherpa Lhosar — Sherpa New Year',
    month: 1, day: 1,
    schools: ['nyingma'],
    regions: ['nepal'],
    type: 'losar',
    multiplier: 10,
    description: 'The Sherpa people of Nepal\'s Khumbu (Everest) region celebrate Lhosar on the same date as standard Tibetan Losar — the first day of the first Tibetan lunar month. The Sherpas are Tibetan Buddhist (primarily Nyingma school) and their calendar follows the standard Phugpa system. Their Lhosar celebrations are centered around Tengboche and Namche Bazaar, with visits to Thyangboche Monastery, prayer flag raising, and community feasting. The Sherpa Lhosar also marks the beginning of the high-altitude climbing season.',
    practices: ['Monastery prayers', 'Prayer flag raising', 'Community feasting', 'Cham dances at Tengboche'],
  },

  {
    id: 'saga_dawa_boudhanath',
    name: 'Saga Dawa Mela — Boudhanath Circumambulation',
    month: 4, day: 15,
    schools: ['all'],
    regions: ['nepal'],
    type: 'duchen',
    multiplier: 10000000,
    description: 'On Saga Dawa Düchen — the most sacred day of the Tibetan year — the great stupa of Boudhanath in Kathmandu becomes the focal point of a massive pilgrimage and circumambulation. Thousands of Tibetan refugees, Nepali Buddhists, and international practitioners gather to walk clockwise around the stupa throughout the day and night. Boudhanath (Jarung Khashor) is one of the largest stupas in the world and a UNESCO World Heritage Site — it holds the relics of the Kassapa Buddha and is considered one of the most powerful places of merit-making in the entire Buddhist world.',
    practices: ['Stupa circumambulation', 'Butter lamp offerings', 'Prostrations', 'Pilgrimage'],
  },

  {
    id: 'buddha_jayanti_nepal',
    name: 'Buddha Jayanti — National Holiday',
    month: 3, day: 15,
    schools: ['all'],
    regions: ['nepal'],
    type: 'practice',
    multiplier: 100,
    description: 'Buddha Jayanti is a national public holiday in Nepal celebrating the birth of Siddhartha Gautama at Lumbini in the 5th century BCE. Lumbini — located in the Terai region of southern Nepal — is one of the four most sacred Buddhist pilgrimage sites in the world (along with Bodh Gaya, Sarnath, and Kushinagar). On this day, Nepalis and pilgrims from across the world visit Lumbini and major temples across the country. Celebrated on the full moon of the Baisakh/Vaishakha month, which approximately corresponds to the 15th day of the Tibetan 3rd month.',
    practices: ['Pilgrimage to Lumbini', 'Temple visits', 'Prayers', 'Merit-making'],
  },

  // ─── Ladakh-specific ─────────────────────────────────────────────────

  {
    id: 'ladakhi_losar',
    name: 'Ladakhi Losar — Lossair',
    month: 11, day: 1,
    schools: ['all'],
    regions: ['ladakh'],
    type: 'losar',
    multiplier: 10,
    description: 'Ladakhi Losar is celebrated two months before standard Tibetan Losar, on the first day of the 11th Tibetan lunar month. Historical accounts suggest the date was moved by the Ladakhi king Tashi Namgyal in the 15th century so that soldiers could celebrate the new year before departing for winter military campaigns against Balti and Tibetan forces. The festival features archery competitions, polo matches, traditional Ladakhi music and dance (including the Jabro wedding dance), monasteries performing Gustor (cham dances), and the serving of chang (barley beer) and kholak (roasted barley). It is the most important social festival in Ladakhi culture.',
    practices: ['Archery and polo', 'Cham dances at monasteries', 'Community feasting', 'Chang and kholak offering'],
  },

  {
    id: 'hemis_festival',
    name: 'Hemis Festival — Guru Rinpoche Birthday',
    nameTib: 'ཧེ་མིས་ཚེས་བཅུ',
    month: 5, day: 10,
    duration: 2,
    schools: ['kagyu', 'drukpa'],
    regions: ['ladakh'],
    type: 'practice',
    multiplier: 10,
    description: 'Hemis Festival is held at Hemis Monastery — the largest and wealthiest monastery in Ladakh, belonging to the Drukpa Kagyu school. Celebrated on the 10th day of the 5th lunar month, the festival honors the birth anniversary of Guru Rinpoche (Padmasambhava). It is the largest and most famous festival in Ladakh, drawing thousands of visitors from India and abroad. The festival features elaborate two-day cham (sacred masked dances) depicting Guru Rinpoche\'s victory over evil forces. Every twelve years, a giant thangka is displayed — the next display will be in 2028.',
    practices: ['Cham masked dances', 'Offerings at Hemis Monastery', 'Pilgrimage', 'Tsok feast'],
  },

  {
    id: 'dosmoche',
    name: 'Dosmoche — Festival of the Scapegoat',
    month: 1, day: 28,
    duration: 2,
    schools: ['all'],
    regions: ['ladakh'],
    type: 'cultural',
    multiplier: 10,
    description: 'Dosmoche is one of the oldest festivals in Ladakh, celebrated at the Leh Palace over two days near the end of the first lunar month. The name means "raising of the poles" — two tall poles decorated with prayer flags, weapons, and effigies representing evil spirits are erected in the main square. Monks from Spituk and Stok monasteries perform elaborate rituals to capture harmful spirits and place them inside a torma (ritual cake effigy called the "dos"). On the final day, the dos is taken outside the town and burnt, symbolically removing all negativity from the community for the coming year.',
    practices: ['Pole raising ceremony', 'Cham dances', 'Spirit expulsion ritual', 'Burning of the dos'],
  },

  {
    id: 'gustor_thiksey',
    name: 'Gustor — Thiksey Monastery',
    month: 10, day: 28,
    duration: 2,
    schools: ['gelug'],
    regions: ['ladakh'],
    type: 'practice',
    multiplier: 10,
    description: 'Gustor (also spelled Gusur) is a two-day ritual festival held at Thiksey Monastery — a Gelug monastery that dramatically resembles the Potala Palace and is one of the most photographed sites in Ladakh. Held on the 28th and 29th days of the 10th lunar month, the festival features cham dances performed by monks in elaborate costumes representing various deities and protectors. The centerpiece is the "destruction of the enemy" ceremony, in which a torma symbolizing harmful forces is dismembered and burnt. Several other Ladakhi monasteries (Hemis, Lamayuru, Diskit) hold their own Gustor at different times of year.',
    practices: ['Cham masked dances', 'Torma ritual', 'Monastic prayers', 'Offering ceremonies'],
  },

  {
    id: 'sindhu_darshan',
    name: 'Sindhu Darshan Festival',
    gregorianMonth: 6, gregorianDay: 15,
    schools: ['all'],
    regions: ['ladakh'],
    type: 'cultural',
    multiplier: 1,
    description: 'Sindhu Darshan (meaning "viewing of the Indus") is an annual cultural festival held on the banks of the Indus River near Leh. Established in 1997 to promote communal harmony and cultural exchange between Ladakh\'s Buddhist, Muslim, and other communities. Representatives from Indian states bring water from their local rivers to be mixed with the Indus, symbolizing national unity. The festival features traditional Ladakhi folk dances, music, archery, and handicrafts. The Indus (Sindhu) River — one of Asia\'s great rivers — originates in Tibet and flows through Ladakh before entering Pakistan.',
    practices: ['River water ceremony', 'Folk dances', 'Music performances', 'Archery'],
  },

  // ─── Cultural / regional ─────────────────────────────────────────────────

  {
    id: 'shoton',
    name: 'Shoton Festival — Yogurt Festival',
    nameTib: 'ཞོ་སྟོན',
    month: 6, day: 30,
    duration: 7,
    schools: ['all'],
    regions: ['tibet'],
    type: 'cultural',
    multiplier: 1,
    description: 'The Yogurt Festival in Tibet (Norbulingka and Drepung Monastery). Monks end their summer meditation retreat, and lay people offer them yogurt. Features giant Thangka displays and opera.',
    practices: ['Thangka unrolling', 'Tibetan opera', 'Yogurt offering'],
  },

  {
    id: 'ongkor',
    name: 'Ongkor — Harvest Festival',
    nameTib: 'འོང་སྐོར',
    month: 7, day: 1,
    schools: ['all'],
    regions: ['tibet'],
    type: 'cultural',
    multiplier: 1,
    description: 'Traditional harvest festival. Farmers circle their fields with monks carrying scriptures, prayer flags, and sacred images. Includes horse racing, archery, and folk singing.',
    practices: ['Field circumambulation', 'Horse racing', 'Archery', 'Traditional dancing'],
  },
];

/**
 * Get holidays for a specific Tibetan month/day, filtered by school and region.
 *
 * A holiday is shown if it matches the user's school OR their region — the two
 * filters are independent. A Kagyu practitioner from Ladakh sees both Kagyu
 * holidays (school match) and Ladakh-specific holidays (region match).
 *
 * @param {number}   month   - Tibetan lunar month
 * @param {number}   day     - Tibetan lunar day
 * @param {string[]} schools - user's selected schools (e.g. ['kagyu'])
 * @param {string[]} regions - user's selected regions (e.g. ['ladakh'])
 * @returns {Holiday[]}
 */
function getHolidaysForDay(month, day, schools = ['all'], regions = ['all']) {
  return HOLIDAYS.filter(h => {
    if (h.gregorianMonth) return false;

    const monthMatch = h.month === month;
    const dayMatch = h.day === day || h.monthlyRecurrence;

    const schoolMatch = schools.includes('all') ||
      h.schools.includes('all') ||
      h.schools.some(s => schools.includes(s));

    const regionMatch = regions.includes('all') ||
      (h.regions && h.regions.includes('all')) ||
      (h.regions && h.regions.some(r => regions.includes(r)));

    return monthMatch && dayMatch && (schoolMatch || regionMatch);
  });
}

/**
 * Get Gregorian-fixed holidays for a given Gregorian month/day.
 * @param {number} gMonth
 * @param {number} gDay
 * @returns {Holiday[]}
 */
function getGregorianHolidaysForDay(gMonth, gDay) {
  return HOLIDAYS.filter(h =>
    h.gregorianMonth === gMonth && h.gregorianDay === gDay
  );
}

/**
 * Get all holidays matching a school and region selection.
 * @param {string[]} schools
 * @param {string[]} regions
 * @returns {Holiday[]}
 */
function getAllHolidaysForSchools(schools = ['all'], regions = ['all']) {
  return HOLIDAYS.filter(h => {
    const schoolMatch = schools.includes('all') ||
      h.schools.includes('all') ||
      h.schools.some(s => schools.includes(s));

    const regionMatch = regions.includes('all') ||
      (h.regions && h.regions.includes('all')) ||
      (h.regions && h.regions.some(r => regions.includes(r)));

    return schoolMatch || regionMatch;
  });
}

/**
 * Get the highest karma multiplier for a day (from holidays + day quality).
 * @param {number} month
 * @param {number} day
 * @param {string[]} schools
 * @returns {number}
 */
function getKarmaMultiplier(month, day, schools = ['all']) {
  const holidays = getHolidaysForDay(month, day, schools);
  if (holidays.length === 0) return 1;
  return Math.max(...holidays.map(h => h.multiplier));
}

const SCHOOLS = [
  { id: 'gelug',   name: 'Gelug',          nameTib: 'དགེ་ལུགས',   calendar: 'phugpa',  color: '#FFF176', description: 'Dalai Lama\'s school. Uses Phugpa calendar.' },
  { id: 'kagyu',   name: 'Karma Kagyu',    nameTib: 'བཀའ་བརྒྱུད', calendar: 'tsurphu', color: '#90CAF9', description: 'Karmapa\'s lineage. Uses Tsurphu calendar.' },
  { id: 'sakya',   name: 'Sakya',          nameTib: 'ས་སྐྱ',       calendar: 'phugpa',  color: '#CE93D8', description: 'Sakya Trizin\'s lineage.' },
  { id: 'nyingma', name: 'Nyingma',        nameTib: 'རྙིང་མ',      calendar: 'phugpa',  color: '#EF9A9A', description: 'Oldest school. Padmasambhava lineage.' },
  { id: 'drukpa',  name: 'Drukpa Kagyu',   nameTib: 'འབྲུག་པ',    calendar: 'phugpa',  color: '#80DEEA', description: 'Bhutan\'s main tradition.' },
  { id: 'bon',     name: 'Bon',            nameTib: 'བོན',          calendar: 'phugpa',  color: '#A5D6A7', description: 'Pre-Buddhist Tibetan tradition.' },
];

const REGIONS = [
  { id: 'tibet',  name: 'Tibet',  nameTib: 'བོད' },
  { id: 'bhutan', name: 'Bhutan', nameTib: 'འབྲུག' },
  { id: 'nepal',  name: 'Nepal',  nameTib: 'བལ་ཡུལ' },
  { id: 'ladakh', name: 'Ladakh', nameTib: 'ལ་དྭགས' },
  { id: 'other',  name: 'Other / Diaspora', nameTib: '' },
];

module.exports = {
  HOLIDAYS,
  SCHOOLS,
  REGIONS,
  getHolidaysForDay,
  getGregorianHolidaysForDay,
  getAllHolidaysForSchools,
  getKarmaMultiplier,
};
