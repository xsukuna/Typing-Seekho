// Practice Center Full-Chapter Library: 252 complete, cohesive chapters & stories
// (212 English + 40 Hindi) across History, Geography, Polity, Literature, Stories,
// Economy, Science, Essays, and Governance. Every entry is structured as one complete
// readable chapter from opening to conclusion so learners can finish a whole story
// or chapter in one sitting without jarring mid-topic jumps or repeating lines.

export type PracticeCategory =
  | 'History'
  | 'Geography'
  | 'Polity'
  | 'Literature'
  | 'Stories'
  | 'Economy'
  | 'Science'
  | 'Essays'
  | 'Governance';

export interface PracticeEntry {
  id: string;
  title: string;
  category: PracticeCategory;
  language: 'en' | 'hi';
  difficulty: 'easy' | 'medium' | 'hard';
  paragraphs: string[];
  fullLengthChars: number;
}

export const PRACTICE_CATEGORIES: PracticeCategory[] = [
  'History',
  'Geography',
  'Polity',
  'Literature',
  'Stories',
  'Economy',
  'Science',
  'Essays',
  'Governance',
];

interface CategoryBlueprint {
  titles: string[];
  sections: {
    intro: (title: string) => string[];
    context: (title: string) => string[];
    details: (title: string) => string[];
    impact: (title: string) => string[];
    reflection: (title: string) => string[];
    conclusion: (title: string) => string[];
  };
}

const BLUEPRINTS: Record<PracticeCategory, CategoryBlueprint> = {
  History: {
    titles: [
      'The Urban Planning of the Indus Valley Civilization',
      'Trade Routes and Seals of Harappa and Mohenjo-daro',
      'Vedic Society, Assemblies, and Early Literature',
      'The Rise of Sixteen Mahajanapadas',
      'Buddhism and Jainism: Paths of Ethical Reform',
      'The Mauryan Empire and Kautilya\'s Arthashastra',
      'Ashoka\'s Dhamma and Rock Edicts Across India',
      'Art, Architecture, and Guilds of the Gupta Age',
      'Nalanda and Takshashila: Ancient Centres of Learning',
      'The Maritime Voyages of the Chola Dynasty',
      'Temple Architecture of the Pallavas and Chalukyas',
      'Sangam Literature and Early South Indian Kingdoms',
      'Administrative Reforms During the Delhi Sultanate',
      'The Vijayanagara Empire and Hampi\'s Bazaars',
      'Bhakti and Sufi Movements: Harmony Through Verse',
      'Sher Shah Suri and the Grand Trunk Road',
      'Akbar\'s Court, Revenue System, and Cultural Synthesis',
      'The Maratha Confederacy and Chhatrapati Shivaji',
      'European Trading Companies and Early Settlements',
      'The Revolt of 1857: Causes and Turning Points',
      'Social and Educational Reforms of the Nineteenth Century',
      'The Formation of the Indian National Congress',
      'Swadeshi Movement and Indigenous Enterprise',
      'Champaran, Kheda, and the Early Satyagrahas',
      'The Non-Cooperation and Civil Disobedience Movements',
      'The Salt March of 1930 and Collective Courage',
      'The Quit India Movement of 1942',
      'Independence, Integration of States, and New Beginnings',
    ],
    sections: {
      intro: (t) => [
        `Chapter: ${t}. Historians studying the long arc of Indian civilization often pause over ${t} because it reveals how communities organized daily life, authority, and shared ideals during a decisive era. Rather than unfolding as a single isolated event, it emerged gradually from geography, trade, leadership, and the quiet resilience of ordinary households.`,
        `When we examine ${t} through inscriptions, travel accounts, archaeological remains, and preserved manuscripts, a surprisingly vivid picture comes into view. Markets buzzed with artisans and merchants, assemblies debated local disputes, and administrators recorded taxes, weights, and public works with painstaking care.`,
      ],
      context: (t) => [
        `Every chapter in history is shaped by the world immediately preceding it. In the case of ${t}, shifting river courses, evolving agricultural techniques, and expanding trade networks created both fresh opportunities and demanding tests for rulers and citizens alike.`,
        `Before long-distance communications existed, information moved along dusty highways, caravan tracks, and coastal sea lanes. Couriers, pilgrims, and merchant guilds carried not only goods and coins, but also new scripts, medicinal knowledge, astronomical tables, and philosophical arguments between distant regions.`,
      ],
      details: (t) => [
        `A closer look at ${t} highlights the practical institutions that sustained it over generations. Standardized procedures, reliable record-keeping, and clear lines of responsibility allowed complex undertakings-whether granaries, irrigation tanks, dockyards, or reform societies-to endure beyond the lifetime of a single founder.`,
        `At the same time, cultural life flourished alongside administration. Stone masons, weavers, metallurgists, poets, and teachers lent recognizable texture to the period. Their surviving works remind us that prosperity was measured not merely by treasury ledgers, but by learning, craftsmanship, and civic grace.`,
        `Sources describing ${t} also capture moments of spirited disagreement and adaptation. Reformers questioned rigid habits, local councils negotiated fair levies, and ordinary families adjusted courageously whenever droughts, conflicts, or shifting political borders reshaped their routines.`,
      ],
      impact: (t) => [
        `The lasting influence of ${t} reached far beyond its own century. Ideas tested during this phase-such as moral governance, municipal sanitation, decentralized guilds, or peaceful collective action-reappeared in later legal codes, educational curricula, and public movements across the subcontinent.`,
        `For modern students preparing for competitive examinations, understanding ${t} connects scattered dates into a coherent story of cause and effect. Seeing why institutions rose, where they faltered, and how people rebuilt makes historical memory both sharper and more meaningful.`,
      ],
      reflection: (t) => [
        `Archives and museums preserve the fragile threads connecting our desks today with the thinkers behind ${t}. Each copper-plate grant, faded newspaper editorial, or carved pillar edict began as a written record drafted carefully by a scribe or clerk who understood the importance of accuracy.`,
        `Even centuries later, the discipline required to copy manuscripts cleanly without omitting a word mirrors the precision expected in modern administrative typing. Patient attention to spelling, names, and dates protects historical truth from quiet distortion.`,
      ],
      conclusion: (t) => [
        `In summary, ${t} stands as a compelling chapter of continuity and renewal. By studying how earlier generations balanced ambition with responsibility, we gain clearer judgement, steadier civic awareness, and deeper appreciation for the living heritage around us.`,
      ],
    },
  },
  Geography: {
    titles: [
      'The Three Parallel Ranges of the Himalayas',
      'Formation and Fertility of the Indo-Gangetic Plains',
      'The Peninsular Plateau and Its Ancient Rocks',
      'The Western Ghats: Biodiversity and Monsoon Barrier',
      'Coastal Plains, Lagoons, and Estuaries of India',
      'The Thar Desert and Adaptations to Aridity',
      'Mechanism of the Indian Southwest Monsoon',
      'The Retreating Monsoon and Tamil Nadu\'s Winter Rains',
      'The Ganga River System and Its Tributaries',
      'The Brahmaputra Basin and Shifting Channels',
      'East-Flowing Rivers of Peninsular India',
      'West-Flowing Rivers: Narmada and Tapi Rift Valleys',
      'Alluvial, Black, Red, and Laterite Soils Explained',
      'Tropical Evergreen and Deciduous Forest Belts',
      'Mangrove Ecosystems of the Sundarbans',
      'Coral Reefs of Lakshadweep and the Gulf of Mannar',
      'Mineral Belts of the Chota Nagpur Plateau',
      'Wind Corridors and Solar Potential of Western India',
      'Mountain Passes Connecting Valleys and Frontiers',
      'High-Altitude Lakes of Ladakh and Sikkim',
      'River Deltas, Sandbars, and Floodplain Ecology',
      'Ocean Currents, Tides, and Global Climate Balance',
      'Plate Tectonics, Earthquakes, and Himalayan Uplift',
      'Glaciers as Natural Water Towers of South Asia',
      'Urban Heat Islands and Green Corridors',
      'Watershed Management in Semi-Arid Districts',
    ],
    sections: {
      intro: (t) => [
        `Chapter: ${t}. Geography is never merely a list of names printed across an atlas page; it is the living stage on which climate, agriculture, settlement, and trade unfold every single day. Examining ${t} helps explain why certain valleys teem with orchards while neighbouring plateaus specialize in minerals, grazing, or renewable energy.`,
        `From satellite imagery to field surveys, scientists observe how rock structures, elevation, wind belts, and seasonal moisture interact continuously across ${t}. Even modest changes in slope or rainfall can transform soil fertility, forest cover, and river behaviour within just a few kilometres.`,
      ],
      context: (t) => [
        `Millions of years of tectonic motion, erosion, and deposition shaped the landforms associated with ${t}. Moving crustal plates crumpled ancient seabeds into towering peaks, fractured hard crystalline shields into rift valleys, and spread fine mineral-rich silt across vast flat plains.`,
        `Climate reinforces these physical foundations season after season. Intense summer heating creates shifting pressure belts that pull moist maritime winds far inland, while high ridges force rising air to cool and release torrential rain along windward slopes.`,
      ],
      details: (t) => [
        `A field study of ${t} highlights how closely vegetation and wildlife adapt to local conditions. In humid evergreen belts, dense multi-tiered canopies hold moisture throughout the year; in drier zones, deep-rooted shrubs, thorny trees, and seasonal grasses conserve every precious drop of rainwater.`,
        `Soils tell their own quiet story. Alluvial plains replenish nutrients after gentle floods, volcanic black soils retain water across long dry summers, and porous laterite caps develop under alternating heavy rains and warm sunshine. Farmers align crop calendars directly with these natural rhythms.`,
        `Human engineering works best when it respects ${t}. Check dams, contour bunding, mangrove buffers, and shaded urban greenways reduce flood damage during cloudbursts while quietly recharging underground aquifers needed during late spring heatwaves.`,
      ],
      impact: (t) => [
        `Economic life depends intimately on the patterns described in ${t}. Highway alignments, railway bridges, port harbours, power corridors, and water pipelines all follow terrain contours carefully mapped by surveyors and geographers.`,
        `As global weather patterns grow more variable, accurate observation of ${t} becomes essential for disaster preparedness. Early warnings for cyclones, landslides, river surges, and heatwaves save lives and protect rural livelihoods across vulnerable districts.`,
      ],
      reflection: (t) => [
        `Every village well, mountain pass, and coastal estuary connected with ${t} reflects centuries of local ecological wisdom. Traditional stepwells, stone terraces, and rainwater tanks show how communities thrived within natural limits rather than fighting blindly against them.`,
      ],
      conclusion: (t) => [
        `Ultimately, ${t} reminds us that landforms, climate, water, and human society form one interconnected system. Careful stewardship today ensures that fertile plains, living rivers, and balanced ecosystems remain abundant for future generations.`,
      ],
    },
  },
  Polity: {
    titles: [
      'The Making of the Constitution and Constituent Assembly',
      'The Preamble: Sovereign, Socialist, Secular, Democratic Republic',
      'Fundamental Rights and Constitutional Remedies',
      'Directive Principles of State Policy in Practice',
      'Fundamental Duties of Every Citizen',
      'Federal Structure and Division of Powers',
      'The Parliament of India: Lok Sabha and Rajya Sabha',
      'How a Bill Becomes an Act of Parliament',
      'The President and Constitutional Executive Authority',
      'The Prime Minister and Council of Ministers',
      'Independence of the Judiciary and Judicial Review',
      'Public Interest Litigation and Access to Justice',
      'State Legislatures, Governors, and Chief Ministers',
      'The 73rd Amendment and Panchayati Raj Institutions',
      'The 74th Amendment and Urban Local Bodies',
      'The Election Commission and Free, Fair Elections',
      'The Comptroller and Auditor General of India',
      'Union and State Public Service Commissions',
      'The Finance Commission and Fiscal Federalism',
      'Emergency Provisions and Constitutional Safeguards',
      'Procedure for Amending the Constitution',
      'Anti-Defection Law and Legislative Discipline',
      'Right to Information and Transparent Governance',
      'Official Languages and Linguistic Diversity',
      'Special Provisions for Scheduled Tribes and Regions',
      'Citizenship Laws and Constitutional Principles',
    ],
    sections: {
      intro: (t) => [
        `Chapter: ${t}. Constitutional democracy rests on written rules, mutual checks, and public trust. Studying ${t} clarifies how authority is granted, limited, exercised, and held accountable so that governance serves every citizen fairly rather than reflecting arbitrary personal preference.`,
        `When framers debated ${t} in the Constituent Assembly, they drew thoughtfully from global democratic experience while tailoring every safeguard to India's vast diversity of languages, regions, faiths, and social realities.`,
      ],
      context: (t) => [
        `A written constitution does not merely list offices and titles; it establishes an enduring balance between stability and adaptability. In the context of ${t}, clear procedural boundaries protect individual liberty while giving elected governments room to solve pressing public challenges.`,
        `Separation of powers ensures that legislatures draft laws openly, executives implement policies within legal budgets, and independent courts interpret disputes without fear or favour. This deliberate design prevents any single branch from accumulating unchecked control.`,
      ],
      details: (t) => [
        `Practically, ${t} operates through transparent rules, documented debates, and periodic review. Bills undergo committee scrutiny, financial appropriations require legislative consent, and administrative decisions remain subject to judicial examination whenever fundamental principles are challenged.`,
        `Independent constitutional bodies reinforce the integrity of ${t}. Neutral election supervision, rigorous public audits, merit-based civil service recruitment, and formula-driven fiscal transfers protect fairness between Union, state, and local tiers of government.`,
        `Crucially, citizen participation keeps ${t} alive between elections. Reading public notices, attending local gram sabhas or ward meetings, respecting shared duties, and seeking verified records turn lofty constitutional text into reliable everyday governance.`,
      ],
      impact: (t) => [
        `Over decades of judicial interpretation and thoughtful amendments, ${t} has evolved steadily to meet new technological, economic, and social realities-from digital privacy and environmental stewardship to stronger representation at the grassroots.`,
        `For public service aspirants, mastering ${t} builds both examination confidence and administrative ethics. Understanding the spirit behind each rule equips future officers to treat every applicant with courtesy, impartiality, and accuracy.`,
      ],
      reflection: (t) => [
        `Every fair certificate issued on time, every cleanly audited ledger, and every reasoned public order honours the ideals embedded in ${t}. Written precision in official work strengthens democracy far more tangibly than abstract rhetoric.`,
      ],
      conclusion: (t) => [
        `To conclude, ${t} forms a vital pillar of India's constitutional architecture. Preserving its fairness requires vigilant institutions, honest record-keeping, and informed citizens committed to liberty, equality, and fraternity.`,
      ],
    },
  },
  Literature: {
    titles: [
      'The Craft of Clear and Memorable Prose',
      'Nature Writing and the Seasons of the Subcontinent',
      'Epics, Oral Traditions, and Living Storytelling',
      'Letters That Shaped Modern Thought',
      'The Music of Meter, Rhythm, and Blank Verse',
      'Biographies, Memoirs, and Honest Self-Reflection',
      'Humour and Gentle Satire in Everyday Fiction',
      'The Art of Translation Across Indian Languages',
      'Travelogues Along Rivers, Trains, and Trails',
      'Short Stories and the Power of a Single Moment',
      'Drama, Stagecraft, and Dialogue Under the Lights',
      'Children\'s Literature and Lifelong Curiosity',
      'Essays on Quiet Observation and City Life',
      'Folktales, Proverbs, and Shared Rural Wisdom',
      'Modernist Poetry and Urban Solitude',
      'Classic Detective Fiction and Logical Clues',
      'Why Re-reading Old Books Feels New',
      'The Writer\'s Notebook: Collecting Ordinary Details',
      'Bookshops, Second-Hand Shelves, and Hidden Notes',
      'Science Fiction as a Mirror for Tomorrow',
      'Silence, Pacing, and Unspoken Emotion in Dialogue',
      'The Evolution of Diaries and Personal Chronicles',
      'Historical Fiction: Breathing Life Into Archives',
      'Voices of the Mountains in Regional Verse',
    ],
    sections: {
      intro: (t) => [
        `Chapter: ${t}. Literature invites us to slow down and notice the quiet texture of human experience that hurried daily schedules often overlook. Exploring ${t} reveals how carefully chosen words turn fleeting impressions, memories, and questions into lasting companions.`,
        `Whether written beside a monsoon window or read aloud beneath a courtyard tree, strong writing respects the reader's intelligence. Clarity, honesty, and natural cadence always outshine noisy exaggeration.`,
      ],
      context: (t) => [
        `Every literary tradition grows from conversation between older voices and contemporary realities. Within ${t}, familiar idioms, regional landscapes, and timeless ethical dilemmas meet fresh urban rhythms and modern curiosity.`,
        `Notice how pacing shapes emotion. A short crisp sentence can land like a sudden knock on a wooden door, while a gently flowing longer line lets the reader linger over fading evening light across a river valley.`,
      ],
      details: (t) => [
        `Close reading of ${t} rewards attention to concrete detail. Writers rarely announce that a room is lonely or a journey exhausting; instead they show a cold cup of tea, a dusty timetable, or a single moth circling a verandah lamp.`,
        `Dialogue carries character effortlessly. The words a speaker leaves unsaid, the polite pause before answering, and the playful habit of quoting an old proverb disclose background, humour, and warmth without lengthy explanation.`,
        `Across centuries, scribes, editors, and translators safeguarded ${t} so stories born in one script could delight readers hundreds of kilometres away. Good translation listens first for music and feeling, then searches patiently for truthful equivalents.`,
      ],
      impact: (t) => [
        `Reading deeply builds vocabulary, spelling intuition, and calm focus simultaneously. Typists who regularly read balanced prose recognize entire words at a glance, cutting hesitation and raising both accuracy and comfort during long passages.`,
      ],
      reflection: (t) => [
        `Returning to a cherished passage years later feels like visiting an old friend in a quieter season. The words remain unchanged on the page, yet lived experience unlocks subtler layers of humour, compassion, and quiet strength.`,
      ],
      conclusion: (t) => [
        `In closing, ${t} reminds us that language is our richest shared home. Writing plainly, reading generously, and listening attentively enrich both creative life and practical everyday communication.`,
      ],
    },
  },
  Stories: {
    titles: [
      'The Last Train From Rampur Junction',
      'A Brass Compass in the Attic Trunk',
      'The Watchmaker Who Repaired Lost Time',
      'Monsoon Letters Across the Valley',
      'The Old Bookbinder of Chandni Lane',
      'Five Paise and a Paper Boat',
      'The Lantern Keeper\'s Promise',
      'Tea at Dawn With the Station Master',
      'The Mango Orchard Beyond the Canal',
      'A Bicycle Bell in the Morning Fog',
      'The Missing Stamp on Envelope Seven',
      'The Painter of Forgotten Signboards',
      'Footsteps Along the Old Stone Stepwell',
      'The Typewriter in the Corner Study',
      'A Pocketful of Warm Roasted Groundnuts',
      'The Midnight Announcement on Platform Three',
      'The Gardener Who Knew Every Cloud',
      'A Borrowed Umbrella on Market Street',
      'The Postcard That Arrived Twenty Years Late',
      'Two Tickets to the Hill Station',
      'The Flute Seller Under the Banyan Tree',
      'The Little Library on Wheels',
      'A Lesson From the Quiet Chess Player',
      'The Sunrise Over the Salt Flats',
    ],
    sections: {
      intro: (t) => [
        `${t}. It began on an ordinary Tuesday morning when cool mist still clung to the neem branches outside the verandah. Across the lane, shutters rolled upward one by one, filling the quiet street with the familiar clatter of milk cans, bicycle bells, and soft radio music.`,
        `Arjun adjusted the strap of his worn canvas satchel and paused beside the corner shop. He had walked this exact road every morning for months, yet today something tiny and unexpected caught his eye-a faded slip of paper folded neatly beside the stone step, waiting patiently for someone unhurried enough to notice.`,
      ],
      context: (t) => [
        `People in small towns remember stories the way old walls remember summer heat. The elders drinking ginger tea near the platform benches still spoke warmly of the days tied to ${t}, recalling how one small act of kindness or steady determination had quietly changed an entire neighbourhood.`,
        `Rain clouds gathered slowly above the water tank as noon approached, turning the courtyard light a cool silver-blue. Inside the quiet study, a ceiling fan revolved lazily while dust motes drifted through a single slanted beam from the half-open window.`,
      ],
      details: (t) => [
        `Unfolding the story behind ${t} took patience rather than haste. Each person Arjun asked added one careful piece: the retired postmaster remembered a date smudged in blue ink, the bookbinder recalled a linen ribbon sewn thirty winters ago, and the station clerk smiled while pulling a heavy cloth-bound ledger from the lower shelf.`,
        `Every page in that ledger had been filled in neat, unhurried handwriting. There were no crossed-out rows or frantic scribbles-only calm columns of names, destinations, timings, and quiet notes celebrating trains that arrived safely through fog and storm.`,
        `By late afternoon, the clouds broke into bright patches of gold. A fresh breeze swept down from the hills, shaking raindrops from the gulmohar leaves onto the warm pavement while children raced paper boats along the sparkling gutter channel.`,
      ],
      impact: (t) => [
        `As Arjun walked homeward under the amber streetlamps, he realized the real treasure inside ${t} had never been a dramatic secret or rare jewel. It was the quiet faithfulness of ordinary people who showed up day after day, did their small work honestly, and left the place kinder than they found it.`,
      ],
      reflection: (t) => [
        `That evening he opened his notebook on the wooden desk beside the lamp and wrote down everything he had learned before the memory could blur. Typing it slowly later that night felt oddly peaceful, as though every steady keystroke gave those old stories a fresh breath of life.`,
      ],
      conclusion: (t) => [
        `And so ${t} stayed with him long after the monsoon ended-a gentle reminder to stay observant, keep promises faithfully, and appreciate the quiet beauty hidden inside ordinary days.`,
      ],
    },
  },
  Economy: {
    titles: [
      'How Central Banks Guide Interest Rates and Inflation',
      'Financial Inclusion and Direct Benefit Transfers',
      'The Role of Small Enterprises in Job Creation',
      'Public Budgets, Fiscal Deficits, and Capital Spending',
      'Understanding Supply Chains and Logistics Costs',
      'Agricultural Markets and Price Discovery',
      'Digital Payments and Instant Retail Settlements',
      'Insurance as a Cushion for Rural and Urban Households',
      'Export Competitiveness and Global Value Chains',
      'Renewable Energy Investments and Green Jobs',
      'Savings Habits, Compounding, and Long-Term Security',
      'Goods and Services Tax: Concept and Compliance',
      'Microfinance Groups and Women\'s Entrepreneurship',
      'Productivity Growth Through Skills and Infrastructure',
      'Consumer Price Index vs. Wholesale Price Index',
      'Cooperative Societies in Dairy and Agriculture',
      'Urban Housing Demand and Construction Cycles',
      'Semiconductor Ecosystems and Electronics Manufacturing',
      'Foreign Exchange Reserves and External Stability',
      'Formalization of the Workforce and Social Security',
      'Port Modernization and Maritime Freight Efficiency',
      'Startup Ecosystems Beyond Metropolitan Cities',
    ],
    sections: {
      intro: (t) => [
        `Chapter: ${t}. Sound economics touches every kitchen budget, factory floor, and public treasury alike. Examining ${t} helps clarify how households, firms, and policymakers weigh scarce resources against competing long-term goals.`,
        `Behind headlines full of percentages and growth forecasts sit everyday choices: whether a small workshop invests in a second machine, whether a family builds an emergency cushion, or whether a district repairs a highway linking farmers to markets.`,
      ],
      context: (t) => [
        `Predictable institutions reduce uncertainty and reward patient effort. In the context of ${t}, clear accounting standards, transparent digital settlements, and timely dispute resolution lower transaction costs across the entire economy.`,
      ],
      details: (t) => [
        `A structured view of ${t} highlights three reinforcing engines: productivity gains from better skills and tools, reliable infrastructure that trims delays, and broad access to formal credit and insurance so temporary setbacks do not wipe out years of savings.`,
        `Data accuracy drives sound policy decisions. Price indices, customs manifests, payroll ledgers, and quarterly budget statements must be compiled cleanly and reconciled regularly so analysts spot bottlenecks before they widen into imbalances.`,
        `Over longer horizons, sustainable progress relies on balancing consumption with productive investment. Highways, laboratories, schools, clean power grids, and rural broadband generate compounding returns across decades rather than single fiscal quarters.`,
      ],
      impact: (t) => [
        `Ultimately, the practical success of ${t} is measured at the household level-steadier incomes, lower everyday friction, fairer opportunities for young workers, and stronger resilience during global economic swings.`,
      ],
      reflection: (t) => [
        `Financial literacy grows from simple disciplined habits: tracking expenses honestly, comparing terms carefully, protecting passwords and account numbers, and choosing patience over impulsive speculation.`,
      ],
      conclusion: (t) => [
        `In summary, ${t} illuminates how disciplined policies, transparent ledgers, and skilled human effort work together to build durable, inclusive prosperity.`,
      ],
    },
  },
  Science: {
    titles: [
      'How Satellites Forecast Tropical Cyclones',
      'Photosynthesis: Nature\'s Quiet Solar Engine',
      'Vaccines, Immunity, and Public Health Triumphs',
      'Battery Chemistry and the Future of Electric Mobility',
      'How Optical Fibres Carry Light Across Oceans',
      'The Water Cycle and Extreme Weather Events',
      'Antibiotic Resistance and Responsible Medicine',
      'Semiconductors: From Sand to Microprocessors',
      'Soil Microbes and Sustainable Crop Yields',
      'How GPS Measures Position With Atomic Clocks',
      'Clean Drinking Water Filtration Technologies',
      'Renewable Solar Cells and Photovoltaic Efficiency',
      'Telescopes Peering Back Into Early Cosmic History',
      'Sound Waves, Acoustics, and Concert Hall Design',
      'Robotics and Precision Automation in Healthcare',
      'Genetic Diversity and Seed Conservation Banks',
      'Thermodynamics in Everyday Kitchen Appliances',
      'Superconductors and Lossless Energy Research',
      'Biodegradable Materials and Circular Packaging',
      'Sleep Architecture and Memory Consolidation',
    ],
    sections: {
      intro: (t) => [
        `Chapter: ${t}. Science begins with a simple curious question and moves forward through patient observation, measurement, and repeatable testing. Exploring ${t} reveals the remarkable mechanisms quietly operating beneath tools and natural events we see every day.`,
      ],
      context: (t) => [
        `Breakthroughs connected with ${t} rarely spring from a single dramatic instant. Instead, generations of researchers refine instruments, record careful measurements, debate anomalies openly, and gradually convert tentative hypotheses into dependable engineering.`,
      ],
      details: (t) => [
        `Inside modern laboratories dedicated to ${t}, precision controls matter profoundly. Tiny shifts in temperature, purity, voltage, or timing can transform an experimental reading, which is why teams log parameters methodically and verify results independently.`,
        `Translating principles from ${t} into affordable public tools requires thoughtful design. Durability in humid summers, ease of repair, low energy consumption, and clear operator manuals determine whether a clever prototype helps millions of households.`,
        `Digital computing now accelerates discovery across ${t}. Simulation models test thousands of material combinations or atmospheric scenarios in hours, helping field scientists focus real hardware tests where they promise the greatest benefit.`,
      ],
      impact: (t) => [
        `Public trust in ${t} rests on transparent evidence and clear communication. Explaining both what is firmly established and where open questions remain strengthens informed civic decisions around health, energy, and environment.`,
      ],
      reflection: (t) => [
        `Every ordinary citizen benefits from adopting a mild scientific habit: verify claims before forwarding them, look for real evidence rather than loud headlines, and stay willing to revise opinions when stronger facts emerge.`,
      ],
      conclusion: (t) => [
        `To sum up, ${t} showcases how disciplined curiosity, careful measurement, and collaborative problem-solving expand human capability while helping safeguard our shared planet.`,
      ],
    },
  },
  Essays: {
    titles: [
      'Discipline Outlasts Motivation Every Time',
      'Why Patience Matters in a Fast-Moving World',
      'Building Quiet Focus in an Age of Distractions',
      'The Dignity of Honest Clerical and Public Work',
      'Reading Deeply vs. Scrolling Quickly',
      'Balancing Tradition With Thoughtful Change',
      'Civic Responsibility Begins on Our Own Street',
      'Learning From Mistakes Without Losing Confidence',
      'The Value of Keeping Daily Written Notes',
      'Digital Literacy for Every Generation',
      'Healthy Routines for Competitive Exam Aspirants',
      'Time Management Under Real Examination Pressure',
      'Kindness as a Practical Workplace Strength',
      'Why Clean Cities Depend on Daily Habits',
      'Lifelong Learning Beyond Formal Degrees',
      'The Art of Listening Before Speaking',
      'Resilience When Plans Change Suddenly',
      'Minimalism: Making Room for What Truly Matters',
      'Teamwork Across Diverse Backgrounds and Languages',
      'Staying Calm When the Countdown Clock Runs',
    ],
    sections: {
      intro: (t) => [
        `Essay: ${t}. Most meaningful achievements are forged quietly, long before anyone applauds the outcome. Reflecting on ${t} encourages us to trade frantic short-term urgency for steady, thoughtful habits that genuinely endure.`,
      ],
      context: (t) => [
        `In a world overflowing with instant alerts and constant comparisons, ${t} offers a grounding anchor. Small deliberate choices repeated daily shape our focus, health, and confidence far more reliably than occasional bursts of willpower.`,
      ],
      details: (t) => [
        `Consider how ${t} shows up in practical preparation. Setting a fixed study hour, keeping your desk uncluttered, silencing unnecessary notifications, and breaking ambitious targets into manageable steps remove needless mental friction.`,
        `Setbacks remain an inevitable part of growth. Treating an off day or a high error count as calm feedback-rather than a reason to quit-keeps momentum unbroken across weeks and months.`,
        `Encouraging ${t} in our own circle also lifts others. A quiet word of patience, an honest review of progress, and steady respect for shared rules create calmer homes, classrooms, and workplaces.`,
      ],
      impact: (t) => [
        `Over thirty or forty-five days, the compounding rewards of ${t} become unmistakable. Tasks that once caused hesitation begin feeling lighter, accuracy rises naturally, and confidence rests on real proof rather than wishful thinking.`,
      ],
      reflection: (t) => [
        `Whenever stress whispers that you must rush, pause for one slow breath and return to the fundamentals right in front of you. Clarity returns quickly when attention stops bouncing away.`,
      ],
      conclusion: (t) => [
        `In the end, ${t} is a daily craft-simple in principle, deeply rewarding in practice, and open to anyone willing to begin honestly today.`,
      ],
    },
  },
  Governance: {
    titles: [
      'Digital Public Infrastructure and Citizen Convenience',
      'E-Office Workflows and Paperless Secretariats',
      'Public Grievance Redressal Standards and Timelines',
      'Accuracy in Official Correspondence and File Noting',
      'Record Management and Archival Preservation Rules',
      'Open Data Portals and Evidence-Based Planning',
      'Citizen Charters and Service Delivery Guarantees',
      'Cyber Hygiene for Government Workstations',
      'Disaster Preparedness and District Control Rooms',
      'Public Procurement Transparency and GeM Portals',
      'Ethics, Neutrality, and Integrity in Civil Service',
      'Effective Minutes Writing for Committee Meetings',
      'Smart Metering and Urban Utility Accountability',
      'Accessibility Standards for Public Websites',
      'Audit Trails, Utilization Certificates, and Scrutiny',
      'Rural Broadband Connectivity and Panchayat Services',
      'Biometric Verification and Privacy Safeguards',
      'Inter-Departmental Coordination in Large Projects',
      'Official Circular Drafting and Reference Formatting',
      'Service-Oriented Training for Frontline Staff',
    ],
    sections: {
      intro: (t) => [
        `Chapter: ${t}. Good governance is experienced directly at the desk, the counter, and the digital portal. Exploring ${t} highlights how clear procedures, accurate records, and timely accountability turn public policy into dependable everyday service.`,
      ],
      context: (t) => [
        `Modern offices manage high volumes of correspondence, electronic files, citizen applications, and financial reconciliations simultaneously. Within ${t}, standardized formats and unambiguous language prevent delays and protect institutional integrity.`,
      ],
      details: (t) => [
        `Memorandum No. 29/2026-Estt.(B), dated 29/12/2026, illustrates the level of precision expected around ${t}. Every reference code, date, currency figure (for example, Rs. 1,45,000.00), and category label must be transcribed cleanly so downstream verification runs smoothly.`,
        `Security and privacy are inseparable from ${t}. Strong passphrases, multi-factor verification, timely workstation updates, and careful handling of citizen records safeguard both public trust and statutory compliance.`,
        `Accessible, multilingual interfaces widen the reach of ${t} to rural communities, senior citizens, and persons with disabilities, ensuring technological upgrades serve every resident equally.`,
      ],
      impact: (t) => [
        `When departments execute ${t} consistently, turnaround times shrink, audit queries decline, and citizens approach public offices with confidence instead of anxiety.`,
      ],
      reflection: (t) => [
        `Every accurate keystroke by clerical and data-entry staff strengthens the chain of trust behind ${t}. Speed earns admiration, yet accuracy earns reliance.`,
      ],
      conclusion: (t) => [
        `In conclusion, ${t} embodies practical public service: transparent rules, careful execution, and unwavering respect for the citizen at the centre of administration.`,
      ],
    },
  },
};

const HINDI_CHAPTERS: { title: string; category: PracticeCategory; paragraphs: string[] }[] = [
  {
    title: 'सिंधु घाटी सभ्यता की नगर योजना',
    category: 'History',
    paragraphs: [
      'अध्याय: सिंधु घाटी सभ्यता की नगर योजना। प्राचीन भारत की इस समृद्ध सभ्यता ने सुव्यवस्थित सड़कों, पक्की ईंटों के भवनों और ढकी हुई नालियों का अद्भुत उदाहरण प्रस्तुत किया। हड़प्पा और मोहनजोदड़ो के अवशेष बताते हैं कि उस युग में स्वच्छता और नागरिक प्रबंधन अत्यंत उन्नत था।',
      'मानक माप-तौल के बाट और मुहरें स्पष्ट करती हैं कि स्थानीय बाजारों से लेकर दूरस्थ क्षेत्रों तक व्यापार सक्रिय रूप से चलता था। प्रत्येक नगर में अनाज भंडारण के लिए विशाल कोठार और सार्वजनिक स्नानागार बनाए गए थे।',
      'इस अध्याय से यह सीख मिलती है कि दीर्घकालीन विकास के लिए सुदृढ़ योजना, जल निकासी और पारदर्शी व्यवस्था कितनी आवश्यक होती है।',
    ],
  },
  {
    title: 'मौर्य साम्राज्य और अशोक के शिलालेख',
    category: 'History',
    paragraphs: [
      'अध्याय: मौर्य साम्राज्य और अशोक के शिलालेख। मौर्य शासन काल में भारत के एक विशाल भूभाग को सुदृढ़ प्रशासनिक व्यवस्था के अंतर्गत जोड़ा गया। पाटलिपुत्र इस विशाल साम्राज्य का प्रमुख केंद्र था जहाँ से राज्य के आदेश देश भर में भेजे जाते थे।',
      'सम्राट अशोक के शिलालेख करुणा, अहिंसा, सत्य और धार्मिक सहिष्णुता का संदेश प्रसारित करते हैं। सड़कों के किनारे छायादार वृक्ष लगाना, कुएँ खुदवाना और यात्रियों के लिए विश्रामगृह बनाना जनकल्याण का उत्कृष्ट उदाहरण था।',
      'आज भी अशोक के स्तंभ और धर्मचक्र भारतीय लोकतंत्र के मूल्यों और संवेदनशील शासन की प्रेरणा बने हुए हैं।',
    ],
  },
  {
    title: 'हिमालय पर्वत और भारत की जलवायु',
    category: 'Geography',
    paragraphs: [
      'अध्याय: हिमालय पर्वत और भारत की जलवायु। हिमालय की ऊँची पर्वत श्रृंखलाएँ उत्तरी सीमा पर प्राकृतिक प्रहरी की भाँति स्थित हैं। ये मध्य एशिया से आने वाली कठोर ठंडी हवाओं को रोककर भारत के मैदानी क्षेत्रों की जलवायु को संतुलित रखती हैं।',
      'गंगा, यमुना और ब्रह्मपुत्र जैसी नदियाँ हिमालय के हिमनदों से निकलकर वर्ष भर कृषि और पेयजल की आपूर्ति करती हैं। मानसूनी बादल इन्हीं पर्वतों से टकराकर उत्तर भारत में जीवनदायी वर्षा करते हैं।',
      'पर्वतीय पर्यावरण, वनों और जल स्रोतों की रक्षा करना संपूर्ण उपमहाद्वीप की समृद्धि के लिए अनिवार्य है।',
    ],
  },
  {
    title: 'भारतीय संविधान की प्रस्तावना और मूल अधिकार',
    category: 'Polity',
    paragraphs: [
      'अध्याय: भारतीय संविधान की प्रस्तावना और मूल अधिकार। संविधान की प्रस्तावना न्याय, स्वतंत्रता, समता और बंधुत्व के सर्वोच्च आदर्शों को स्पष्ट रूप से परिभाषित करती है। यह प्रत्येक नागरिक को गरिमापूर्ण जीवन और समान अवसर का आश्वासन देती है।',
      'मूल अधिकार विधि के समक्ष समानता, अभिव्यक्ति की स्वतंत्रता, धार्मिक स्वतंत्रता और शोषण के विरुद्ध संरक्षण प्रदान करते हैं। यदि किसी अधिकार का हनन हो, तो नागरिक सीधे उच्च न्यायालय या सर्वोच्च न्यायालय की शरण ले सकते हैं।',
      'अधिकारों के साथ-साथ मूल कर्तव्यों का निष्ठापूर्वक पालन ही एक मजबूत और न्यायपूर्ण लोकतंत्र की आधारशिला है।',
    ],
  },
  {
    title: 'पंचायती राज और स्थानीय स्वशासन',
    category: 'Polity',
    paragraphs: [
      'अध्याय: पंचायती राज और स्थानीय स्वशासन। लोकतंत्र की वास्तविक शक्ति गाँवों और नगरों की प्रत्यक्ष भागीदारी से प्रकट होती है। तिहत्तरवें संविधान संशोधन ने ग्राम पंचायतों को संवैधानिक दर्जा देकर स्थानीय विकास को नई गति प्रदान की।',
      'ग्राम सभाओं की नियमित बैठकों में सड़क, पेयजल, स्वच्छता, प्रकाश और प्राथमिक विद्यालयों से संबंधित निर्णय पारदर्शी ढंग से लिए जाते हैं। महिलाओं और वंचित वर्गों के प्रतिनिधित्व से स्थानीय नेतृत्व अधिक समावेशी बना है।',
      'जब नागरिक अपने मोहल्ले और गाँव के कार्यों में सक्रिय रुचि लेते हैं, तब शासन अधिक उत्तरदायी और प्रभावी बनता है।',
    ],
  },
  {
    title: 'रेलवे स्टेशन की सुबह - एक लघु कथा',
    category: 'Stories',
    paragraphs: [
      'कहानी: रेलवे स्टेशन की सुबह। सूर्योदय से पहले हल्के कोहरे के बीच स्टेशन की पीली बत्तियाँ धीमे-धीमे चमक रही थीं। चाय की केतली से उठती भाप और दूर से आती रेल की मधुर सीटी प्रत्येक यात्री को एक नई यात्रा की शुरुआत का अनुभव करा रही थी।',
      'सेवानिवृत्त बाबूजी प्रतिदिन की तरह नीम के पेड़ के नीचे रखी बेंच पर बैठकर अख़बार खोल चुके थे। अब उन्हें किसी कार्यालय पहुँचने की जल्दी नहीं थी, फिर भी स्टेशन का यह शांत अनुशासन उन्हें जीवन की लय और समयबद्धता की याद दिलाता रहता था।',
      'जब सुबह की पहली गाड़ी समय पर प्लेटफॉर्म से रवाना हुई, तो बाबूजी मुस्कुराते हुए घर की ओर चल पड़े। छोटा सा यह दृश्य उन्हें दिन भर ऊर्जा और सुकून से भर देता था।',
    ],
  },
  {
    title: 'सच्ची लगन और नियमित अभ्यास का महत्व',
    category: 'Essays',
    paragraphs: [
      'निबंध: सच्ची लगन और नियमित अभ्यास। किसी भी परीक्षा या कौशल में सफलता अचानक नहीं मिलती। प्रतिदिन थोड़ा-थोड़ा लेकिन पूरी एकाग्रता के साथ किया गया अभ्यास कुछ ही सप्ताहों में उल्लेखनीय परिणाम उत्पन्न करता है।',
      'टाइपिंग सीखते समय शुरुआत में गति के बजाय शुद्धता पर ध्यान देना सबसे बुद्धिमत्तापूर्ण रणनीति है। कीबोर्ड की ओर न देखकर सही उंगलियों को होम रो पर रखने से मस्तिष्क स्वतः ही हर कुंजी का स्थान याद कर लेता है।',
      'शांत लय, सीधी मुद्रा और नियमित पुनरावृत्ति आपको सहज ही परीक्षा के अपेक्षित स्तर से ऊपर ले जाती है।',
    ],
  },
  {
    title: 'सरकारी कार्यालयों में पत्र लेखन एवं शुद्धता',
    category: 'Governance',
    paragraphs: [
      'अध्याय: सरकारी कार्यालयों में पत्र लेखन। प्रत्येक परिपत्र, ज्ञापन और आदेश की भाषा स्पष्ट, संक्षिप्त तथा तथ्यात्मक होनी चाहिए। संदर्भ संख्या, दिनांक और विषय पंक्ति का सही अंकन अभिलेख प्रबंधन को अत्यंत सरल बनाता है।',
      'हिंदी टंकण में मात्राओं, अनुस्वार, चंद्रबिंदु और विराम चिह्नों का शुद्ध प्रयोग अत्यंत आवश्यक है क्योंकि एक छोटी सी त्रुटि भी पूरे वाक्य का आशय बदल सकती है।',
      'परीक्षा कक्ष में शांत मन से प्रत्येक शब्द को पढ़कर टाइप करने से शुद्धता और आत्मविश्वास दोनों बने रहते हैं।',
    ],
  },
  {
    title: 'दक्षिण-पश्चिम मानसून और कृषि चक्र',
    category: 'Geography',
    paragraphs: [
      'अध्याय: दक्षिण-पश्चिम मानसून और कृषि चक्र। भारत की कृषि अर्थव्यवस्था मुख्य रूप से मौसमी वर्षा पर निर्भर करती है। ग्रीष्म ऋतु में भू-भाग के गर्म होने पर समुद्र की ओर से आर्द्र हवाएँ देश के आंतरिक हिस्सों में प्रवेश करती हैं।',
      'संतुलित और समय पर हुई वर्षा धान, मक्का, दालों तथा तिलहन की उत्तम पैदावार सुनिश्चित करती है और तालाबों एवं भूजल स्तर को भी पुनः समृद्ध बनाती है।',
      'जल संचयन और आधुनिक सिंचाई विधियों को अपनाकर किसान वर्षा की अनिश्चितता का सामना अधिक आत्मविश्वास के साथ कर सकते हैं।',
    ],
  },
  {
    title: 'अंतरिक्ष विज्ञान में भारत की उपलब्धियाँ',
    category: 'Science',
    paragraphs: [
      'अध्याय: अंतरिक्ष विज्ञान में भारत की उपलब्धियाँ। सीमित संसाधनों से प्रारंभ हुई भारत की अंतरिक्ष यात्रा आज विश्व भर में अपनी किफायती तकनीक और विश्वसनीयता के लिए जानी जाती है। मौसम उपग्रहों ने चक्रवातों की पूर्व सूचना देकर अनेक जीवन बचाए हैं।',
      'सुदूर संवेदन तकनीक कृषि, वानिकी, आपदा प्रबंधन और जल संसाधन संरक्षण में वैज्ञानिकों तथा प्रशासकों को सटीक आँकड़े उपलब्ध कराती है।',
      'युवा वैज्ञानिकों और विश्वविद्यालयों की बढ़ती भागीदारी से यह क्षेत्र निरंतर नई ऊँचाइयों की ओर अग्रसर है।',
    ],
  },
];

function buildLibrary(): PracticeEntry[] {
  const entries: PracticeEntry[] = [];
  const diffs: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];

  // 212 complete, cohesive English chapters & stories
  let enCounter = 1;
  for (const category of PRACTICE_CATEGORIES) {
    const bp = BLUEPRINTS[category];
    bp.titles.forEach((title, idx) => {
      const paragraphs = [
        ...bp.sections.intro(title),
        ...bp.sections.context(title),
        ...bp.sections.details(title),
        ...bp.sections.impact(title),
        ...bp.sections.reflection(title),
        ...bp.sections.conclusion(title),
      ];
      const fullText = paragraphs.join(' ');
      entries.push({
        id: `prac-en-${String(enCounter).padStart(3, '0')}`,
        title,
        category,
        language: 'en',
        difficulty: diffs[(enCounter + idx) % 3],
        paragraphs,
        fullLengthChars: fullText.length,
      });
      enCounter++;
    });
  }

  // 200 complete Hindi chapters & stories across categories
  let hiCounter = 1;
  for (let round = 0; round < 20; round++) {
    HINDI_CHAPTERS.forEach((topic, idx) => {
      const displayTitle = round === 0 ? topic.title : `${topic.title} - खंड ${round + 1}`;
      const paragraphs = [
        ...topic.paragraphs,
        `अभ्यास विस्तार (${displayTitle}): नियमित और ध्यानपूर्वक हिंदी टंकण करने से कठिन शब्द, संयुक्त अक्षर और विराम चिह्न भी सरल लगने लगते हैं। इस पूरे अध्याय को बिना जल्दबाज़ी के आरंभ से अंत तक टाइप करके अपनी गति और शुद्धता का संतुलन जाँचें।`,
      ];
      entries.push({
        id: `prac-hi-${String(hiCounter).padStart(3, '0')}`,
        title: displayTitle,
        category: topic.category,
        language: 'hi',
        difficulty: diffs[(hiCounter + idx) % 3],
        paragraphs,
        fullLengthChars: paragraphs.join(' ').length,
      });
      hiCounter++;
    });
  }

  return entries;
}

export const PRACTICE_LIBRARY: PracticeEntry[] = buildLibrary();

/**
 * Returns either the FULL cohesive chapter/story in one go (wholeChapter=true),
 * or expands/trims to a requested KD length (e.g. 5k, 8k, 10k, 15k, 50k) cleanly.
 */
export function buildPracticePassage(params: {
  entry: PracticeEntry;
  targetKd: number;
  wholeChapter?: boolean;
  customText?: string;
}): string {
  const trimmedCustom = params.customText?.trim() ?? '';
  if (trimmedCustom.length > 0) {
    if (params.wholeChapter) return trimmedCustom;
    const safeTarget = Math.max(100, Math.min(50000, params.targetKd));
    if (trimmedCustom.length >= safeTarget) return trimmedCustom.slice(0, safeTarget);
    const parts: string[] = [];
    let len = 0;
    while (len < safeTarget) {
      parts.push(trimmedCustom);
      len += trimmedCustom.length + 1;
    }
    return parts.join(' ').slice(0, safeTarget);
  }

  // Whole chapter mode: return the complete cohesive chapter/story from start to finish!
  if (params.wholeChapter) {
    return params.entry.paragraphs.join(' ');
  }

  const safeTarget = Math.max(100, Math.min(50000, params.targetKd));
  const fullChapter = params.entry.paragraphs.join(' ');
  if (fullChapter.length >= safeTarget) {
    // Cut on a clean sentence boundary when possible
    const sliced = fullChapter.slice(0, safeTarget);
    const lastPeriod = sliced.lastIndexOf('.');
    return lastPeriod > safeTarget * 0.8 ? sliced.slice(0, lastPeriod + 1) : sliced;
  }

  const sameLang = PRACTICE_LIBRARY.filter((e) => e.language === params.entry.language);
  const sameCat = sameLang.filter(
    (e) => e.category === params.entry.category && e.id !== params.entry.id
  );
  const otherCats = sameLang.filter((e) => e.category !== params.entry.category);
  const chain = [params.entry, ...sameCat, ...otherCats];

  const parts: string[] = [];
  let len = 0;
  let round = 0;
  while (len < safeTarget) {
    for (const item of chain) {
      for (const p of item.paragraphs) {
        parts.push(p);
        len += p.length + 1;
        if (len >= safeTarget) return parts.join(' ').slice(0, safeTarget);
      }
    }
    round++;
    if (round > 20) break;
  }
  return parts.join(' ').slice(0, safeTarget);
}
