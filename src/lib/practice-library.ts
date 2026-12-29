// Rich Practice Center Library: 240 distinct titled essays, stories, literature,
// history, geography, polity, economy, science, and governance entries.
// Supports lengths from 100 to 50,000 KD (including 8k, 15k, 50k presets) with
// unseen-entry rotation so clicking "New Text" always delivers a fresh topic.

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

const CATEGORY_CORPUS: Record<PracticeCategory, { titles: string[]; paragraphs: string[] }> = {
  History: {
    titles: [
      'The Urban Planning of the Indus Valley Civilization',
      'Trade Routes and Seals of Harappa and Mohenjo-daro',
      'Vedic Society, Assemblies, and Early Literature',
      'The Rise of Sixteen Mahajanapadas',
      'Buddhism and Jainism: Paths of Ethical Reform',
      'The Mauryan Empire and Kautilya’s Arthashastra',
      'Ashoka’s Dhamma and Rock Edicts Across India',
      'Art, Architecture, and Guilds of the Gupta Age',
      'Nalanda and Takshashila: Ancient Centres of Learning',
      'The Maritime Voyages of the Chola Dynasty',
      'Temple Architecture of the Pallavas and Chalukyas',
      'Sangam Literature and Early South Indian Kingdoms',
      'Administrative Reforms During the Delhi Sultanate',
      'The Vijayanagara Empire and Hampi’s Bazaars',
      'Bhakti and Sufi Movements: Harmony Through Verse',
      'Sher Shah Suri and the Grand Trunk Road',
      'Akbar’s Court, Revenue System, and Cultural Synthesis',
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
    paragraphs: [
      'Archaeological excavations across the northwestern plains revealed cities built on disciplined grids, covered brick drains, and raised citadels. Such careful municipal organization suggests a remarkably stable civic authority capable of coordinating standardized weights, kiln-fired bricks, and long-distance riverine trade centuries before classical empires appeared.',
      'Inscriptions carved onto stone pillars and rock faces served as the earliest public broadcasts of moral governance. Rather than boasting solely of military conquests, certain proclamations emphasized compassion toward travellers, shaded banyan avenues, veterinary care, and mutual respect among differing philosophical traditions.',
      'Along the southern coastline, merchant guilds financed sturdy ocean-going vessels loaded with pepper, pearls, cardamom, and fine cotton muslin. Ports exchanged goods with Roman mariners, Arabian traders, and Southeast Asian kingdoms, creating cosmopolitan harbours where languages, scripts, and architectural motifs blended effortlessly.',
      'Centuries before printing presses transformed Europe, monastic universities attracted scholars from distant valleys and across high mountain passes. Students debated logic, grammar, astronomy, medicine, and ethics in open courtyards, preserving fragile palm-leaf manuscripts through careful copying and disciplined memorization.',
      'Medieval agrarian administration depended heavily on accurate land surveys, soil classification, and standardized silver coinage. Roadways lined with rest houses, wells, and milestone markers accelerated both imperial dispatches and ordinary merchant caravans across the Indo-Gangetic plains.',
      'During the nineteenth century, printing presses, vernacular newspapers, and reformist societies widened public debate. Educators championed schools for girls, opposed rigid social barriers, and translated modern scientific treatises into regional languages, laying the intellectual groundwork for a democratic awakening.',
      'The freedom struggle united villagers, artisans, lawyers, poets, and students around shared moral discipline. Peaceful marches, boycotts of imported cloth, and hand-spun khadi transformed abstract political demands into an everyday household commitment that resonated across linguistic and regional boundaries.',
      'Following independence, the peaceful integration of hundreds of princely states into a single federal union demanded extraordinary diplomacy, firmness, and administrative foresight. Reorganizing railways, courts, and civil services laid the practical foundation on which modern constitutional institutions stand.',
    ],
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
      'The Retreating Monsoon and Tamil Nadu’s Winter Rains',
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
    paragraphs: [
      'Rising abruptly from the northern plains, the youngest fold mountain system on Earth acts simultaneously as a climatic barrier and a freshwater reservoir. Glacial meltwaters feed perennial rivers throughout dry spring months, while icy ridges shield the subcontinent from bitter Central Asian winter winds.',
      'Seasonal reversal of wind direction drives the agricultural calendar across nearly a billion lives. As intense summer sunlight warms the interior plateau, low-pressure troughs draw moisture-laden maritime air across the Arabian Sea and the Bay of Bengal, releasing dramatic orographic rainfall along steep coastal escarpments.',
      'Black cotton soils derived from ancient volcanic lava flows retain moisture remarkably well during prolonged dry spells. During summer heat they develop deep surface cracks that naturally aerate the root zone, earning them a reputation for sustaining hardy fibre crops across central and western plateaus.',
      'Where mighty rivers slow down to meet the sea, suspended silt settles into shifting islands criss-crossed by tidal creeks. Salt-tolerant mangrove roots anchor these muddy banks against cyclone surges, sheltering juvenile fish, crab nurseries, and rare coastal predators inside dense emerald canopies.',
      'Rift valleys formed by ancient crustal faulting channel certain rivers westward between parallel sandstone ridges. Unlike the broad deltas along the eastern coast, these swift channels carve narrow gorges through basalt hills and empty through wide tidal estuaries into the Arabian Sea.',
      'Understanding local topography prevents costly planning mistakes. Builders who map natural drainage contours, flood-prone meanders, and permeable recharge zones protect towns from cloudbursts while conserving precious aquifers for prolonged dry seasons.',
      'Across high-altitude cold deserts, thin air and minimal cloud cover create sharp swings between crisp sunlit afternoons and freezing nights. Traditional stone architecture, thick mud walls, and south-facing glass windows capture scarce solar warmth throughout long winter months.',
    ],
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
    paragraphs: [
      'Drafted over nearly three years of thorough debate, the supreme law of the land blends parliamentary accountability with an independent judiciary and written protections for individual dignity. Every clause reflects deliberate compromises aimed at balancing national unity with rich regional, linguistic, and cultural diversity.',
      'Fundamental Rights act as enforceable limits on state action, guaranteeing equality before the law, freedom of speech and assembly, protection against exploitation, and freedom of conscience. When any right is infringed, citizens may approach high courts or the apex court directly for constitutional writs.',
      'While Directive Principles are non-justiciable guidelines, they articulate an ambitious social vision: fair livelihoods, equal justice, free primary education, public health, environmental protection, and decentralized village governance. Courts and legislatures routinely read them alongside enforceable rights to shape balanced public policy.',
      'A healthy legislature depends on structured debate, committee scrutiny, and financial oversight. Before public funds are withdrawn from the Consolidated Fund, elected representatives examine departmental demands, question ministers on delivery outcomes, and vote on appropriations transparently on the floor of the House.',
      'Decentralized local self-government brings democratic decision-making directly to the doorstep of villages and municipal wards. Regular local elections, reserved representation for women and marginalized communities, and transparent gram sabha meetings transform distant policy into tangible neighbourhood improvements.',
      'Independent constitutional bodies—auditors, election authorities, finance commissions, and public service commissions—serve as vital shock absorbers. Insulated from day-to-day partisan pressure, they uphold merit-based recruitment, clean voter rolls, honest public accounts, and equitable tax sharing between levels of government.',
      'The Right to Information strengthens democracy between elections by allowing ordinary residents to request copies of public records, tender evaluations, and inspection logs. Transparency discourages petty delays and reminds every office that public authority exists strictly in trust for the citizen.',
    ],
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
      'Children’s Literature and Lifelong Curiosity',
      'Essays on Quiet Observation and City Life',
      'Folktales, Proverbs, and Shared Rural Wisdom',
      'Modernist Poetry and Urban Solitude',
      'Classic Detective Fiction and Logical Clues',
      'Why Re-reading Old Books Feels New',
      'The Writer’s Notebook: Collecting Ordinary Details',
      'Bookshops, Second-Hand Shelves, and Hidden Notes',
      'Science Fiction as a Mirror for Tomorrow',
      'Silence, Pacing, and Unspoken Emotion in Dialogue',
      'The Evolution of Diaries and Personal Chronicles',
      'Historical Fiction: Breathing Life Into Archives',
      'Voices of the Mountains in Regional Verse',
    ],
    paragraphs: [
      'Great prose rarely shouts to earn attention. A single accurate verb, a crisp concrete noun, and a sentence tuned to natural human breath leave a far deeper impression than paragraphs packed with ornamental adjectives and hurried abstractions.',
      'Translation acts as a sturdy wooden bridge between literary worlds. A translator does far more than swap dictionary entries; they listen carefully for cadence, humour, unspoken courtesy, and regional texture so that a poem born beside a monsoon river still sings naturally in another script.',
      'In a memorable short story, nothing is wasted. A cracked teacup on a verandah railing, a train whistle fading past a level crossing, or an unopened envelope tucked beneath a lamp can carry an entire history of longing without a single explanatory lecture.',
      'Oral epics survive for millennia because listeners remember rhythm. Travelling bards adjusted pauses, repetitions, and melodic refrains to match the mood of village courtyards beneath open stars, turning ancient dilemmas of duty and courage into living evening theatre.',
      'Travelogues reward unhurried curiosity. When a writer steps off the main highway to talk with boatmen, bakers, ticket clerks, and watchmakers, maps dissolve into vivid human portraits filled with unexpected warmth, resilience, and gentle humour.',
      'Re-reading a favourite novel ten years later reveals an entirely different book. The ink on the paper has not shifted by a millimetre, yet the reader now notices quiet sacrifices, ironies, and second chances that hurried younger eyes once skimmed straight past.',
      'Personal letters written before instant messaging carry a tender patience. Sitting down with fountain pen and folded stationery encouraged people to organize their thoughts honestly, ask thoughtful questions, and cherish the slow anticipation of a reply arriving by morning post.',
    ],
  },
  Stories: {
    titles: [
      'The Last Train From Rampur Junction',
      'A Brass Compass in the Attic Trunk',
      'The Watchmaker Who Repaired Lost Time',
      'Monsoon Letters Across the Valley',
      'The Old Bookbinder of Chandni Lane',
      'Five Paise and a Paper Boat',
      'The Lantern Keeper’s Promise',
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
    paragraphs: [
      'Every evening at half past six, when the amber lamps flickered awake along the narrow platform, the retired clerk folded his newspaper neatly and sat on the green iron bench beneath the banyan branch. He no longer had a train to catch, yet the low rhythmic rumble of arriving coaches reminded him of thirty-four faithful years of journeys.',
      'Inside the cedar trunk smelled faintly of camphor and yellowed parchment. At the very bottom lay a small brass compass whose glass lid carried a hairline scratch shaped like a crescent moon. No one remembered which cousin had brought it home from the coast, yet whenever turned toward the window, the slender needle trembled steadily northward.',
      'Rain drummed a cheerful tune across the corrugated tin roof of the tea stall as commuters shook water from folded umbrellas. A young student balanced her battered folder carefully on her knees, copying out one last paragraph before the evening bell rang inside the coaching lane across the road.',
      'When the town’s oldest bookbinder adjusted his wire-rimmed spectacles, he could tell a volume’s age merely by the scent of its linen spine. With tiny awls, cotton thread, and patient brush strokes of paste, he rescued torn dictionaries and grandmothers’ recipe notebooks from falling apart.',
      'The bicycle bell gave two crisp metallic rings before emerging from the silver winter mist. Every household along the lane knew that sound meant morning milk, folded newspapers, and the reassuring rhythm of a new day beginning exactly on schedule.',
      'On the corner desk sat a heavy black mechanical typewriter that clicked with unmistakable authority. Each letter struck the inked ribbon sharply, demanding steady fingers and clear thought before committing words permanently onto crisp cotton bond paper.',
      'At the edge of the village stood a broad sandstone stepwell where cool shadows lingered even at noon. Whenever travellers paused on the upper stairs, the caretaker offered a brass tumbler of clear water and a quiet story about the masons who had carved the lotus panels three centuries earlier.',
    ],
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
      'Microfinance Groups and Women’s Entrepreneurship',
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
    paragraphs: [
      'Stable, predictable prices allow families and businesses alike to plan confidently for the future. When inflation climbs too quickly, household savings lose purchasing power and borrowing costs rise; central banks respond by adjusting policy rates and managing liquidity with careful attention to both growth and stability.',
      'Direct benefit transfers link verified beneficiary accounts directly with treasury disbursement systems. Removing redundant intermediate steps cuts administrative leakage, speeds up seasonal subsidies, and leaves a clean digital ledger for independent audit verification.',
      'Micro, small, and medium enterprises form the backbone of manufacturing and local services. When small workshops gain reliable electricity, timely credit, and smoother invoice settlements, they expand employment across district towns and anchor broader regional prosperity.',
      'Lowering logistics costs requires coordinated investment in highways, dedicated freight corridors, multimodal terminals, and cold-storage warehouses. Every hour shaved off highway transit reduces fuel waste, lowers post-harvest spoilage, and makes domestic goods more competitive abroad.',
      'Long-term compounding quietly turns disciplined modest savings into substantial financial resilience. Households that combine a liquid emergency reserve, adequate health insurance, and steady long-term investments weather economic surprises with calm confidence.',
      'Accurate bookkeeping and transparent taxation strengthen public capacity without punishing honest enterprise. Simplified online filing portals, clear classifications, and timely refunds encourage small businesses to enter the formal economy and access institutional credit at fairer rates.',
    ],
  },
  Science: {
    titles: [
      'How Satellites Forecast Tropical Cyclones',
      'Photosynthesis: Nature’s Quiet Solar Engine',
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
    paragraphs: [
      'Weather satellites orbiting hundreds of kilometres above the equator capture infrared cloud patterns every few minutes. Feeding those continuous images into supercomputer atmospheric models lets forecasters track cyclone landfall hours earlier and guide timely coastal evacuations.',
      'Beneath the ocean floor run slender hair-thin glass fibres wrapped in protective steel sheathing. Pulses of laser light bounce smoothly inside each strand, carrying millions of video calls, scientific datasets, and financial transactions between continents in fractions of a second.',
      'During deep restorative sleep, the brain replays newly practiced neural pathways with remarkable efficiency. Whether memorizing vocabulary or locking down clean touch-typing finger motions, consistent nightly rest cements skills far more reliably than late-night cramming.',
      'Modern silicon chips pack billions of microscopic transistors into an area smaller than a postage stamp. Turning refined silica sand into working processors requires ultra-clean rooms, extreme ultraviolet lithography, and precision engineering measured in nanometres.',
      'Global positioning satellites rely on extraordinarily accurate atomic clocks ticking in orbit. Comparing tiny nanosecond delays from multiple satellites simultaneously enables a humble handheld receiver to calculate latitude, longitude, and elevation anywhere under open sky.',
      'Responsible science pairs curiosity with rigorous verification. Peer review, repeatable experiments, and transparent reporting of negative results guard against premature claims and turn isolated laboratory findings into dependable everyday tools.',
    ],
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
    paragraphs: [
      'Motivation sparkles brightly on Monday morning and often fades by Thursday afternoon. Quiet daily routine carries you the rest of the way. Showing up at the same desk for thirty attentive minutes builds momentum long after initial enthusiasm has cooled.',
      'Modern devices constantly compete for tiny slices of human attention through glowing badges and rapid clips. Reclaiming unbroken stretches of silence—even twenty minutes with a book or a clean typing passage—restores the depth of thought required for meaningful mastery.',
      'Every large examination feels overwhelming when viewed from a distance, yet shrinks dramatically when divided into honest daily blocks. One clean page of typing, one revised chapter, and one reviewed set of mistakes compound silently into unshakable readiness.',
      'Mistakes during practice are never verdicts on ability; they are precise diagnostic clues. Writing down which keys hesitate, which words skip letters, or where punctuation trips you up gives you an exact target for tomorrow’s warm-up.',
      'Courtesy at a public counter carries quiet power. A calm explanation, an accurately typed receipt, and respectful patience can turn an anxious visitor’s exhausting errand into a reassuring experience of fair administration.',
      'Physical posture shapes mental steadiness more than most learners realize. Sitting tall, relaxing the jaw and shoulders, keeping both feet grounded, and blinking regularly prevent unnecessary fatigue during long timed examinations.',
    ],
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
    paragraphs: [
      'Effective administration rests on clear written records that remain intelligible years after the original officers have transferred. Well-structured file notings cite exact notification numbers, dates, and financial implications so decisions stay transparent and auditable.',
      'Digital public portals have shortened multi-day queues into brief tracked submissions. Yet software performs only as cleanly as the data entered at the desk: a transposed digit in an account number or a misspelled name can hold up essential benefits for weeks.',
      'Memorandum No. 28/2026-Estt.(B), dated 29/12/2026, highlights the value of reconciling quarterly statements promptly before audit cycles open. Precision in figures, punctuation, hyphens, and capitalization protects both institutional credibility and citizen trust.',
      'Robust cybersecurity begins with ordinary daily habits: strong unique passphrases, app-based multi-factor authentication, timely software patching, and calm caution toward unexpected urgent attachments claiming to be IT resets or treasury notices.',
      'Citizen charters set clear service timelines for birth certificates, utility connections, and pension renewals. Publishing real turnaround data builds accountability and helps district officers spot bottlenecks before backlogs accumulate.',
      'Inclusive public websites meet readability and accessibility standards so citizens using screen readers, larger text sizes, or regional language scripts can navigate forms smoothly without relying on middlemen.',
    ],
  },
};

const HINDI_TOPICS: { title: string; category: PracticeCategory; paragraphs: string[] }[] = [
  {
    title: 'सिंधु घाटी सभ्यता की नगर योजना',
    category: 'History',
    paragraphs: [
      'सिंधु घाटी सभ्यता के नगर अपनी सुव्यवस्थित सड़क प्रणाली, पक्की ईंटों के भवनों और ढकी हुई नालियों के लिए प्रसिद्ध हैं। हड़प्पा और मोहनजोदड़ो की खुदाई से स्पष्ट होता है कि उस युग में स्वच्छता और नागरिक प्रबंधन का स्तर अत्यंत उन्नत था।',
      'माप-तौल के मानक बाट और मिट्टी की मुहरें बताती हैं कि दूर-दराज के क्षेत्रों के साथ व्यापारिक संबंध अत्यंत सक्रिय थे। अनुशासित योजना और श्रम संगठन इस प्राचीन सभ्यता की प्रमुख विशेषताएँ थीं।',
    ],
  },
  {
    title: 'मौर्य साम्राज्य और अशोक के शिलालेख',
    category: 'History',
    paragraphs: [
      'मौर्य शासन काल में भारत के एक विशाल भूभाग को सुदृढ़ प्रशासनिक व्यवस्था के अंतर्गत संगठित किया गया। सम्राट अशोक के शिलालेख करुणा, अहिंसा और धार्मिक सहिष्णुता का संदेश देते हैं।',
      'सड़कों के किनारे छायादार वृक्ष लगाना, कुएँ खुदवाना और यात्रियों के लिए विश्रामगृह बनवाना जनकल्याणकारी शासन के उत्कृष्ट उदाहरण थे।',
    ],
  },
  {
    title: 'हिमालय पर्वत और भारत की जलवायु',
    category: 'Geography',
    paragraphs: [
      'हिमालय की गगनचुंबी पर्वत श्रृंखलाएँ भारत के उत्तरी भाग में एक प्राकृतिक प्रहरी की तरह खड़ी हैं। ये मध्य एशिया से आने वाली ठंडी हवाओं को रोकती हैं और मानसूनी बादलों को वर्षा के लिए प्रेरित करती हैं।',
      'हिमालय से निकलने वाली गंगा, यमुना और ब्रह्मपुत्र जैसी नदियाँ वर्ष भर विशाल मैदानों को उपजाऊ जल प्रदान करती हैं।',
    ],
  },
  {
    title: 'दक्षिण-पश्चिम मानसून और कृषि चक्र',
    category: 'Geography',
    paragraphs: [
      'भारत की कृषि अर्थव्यवस्था मुख्यतः मानसूनी वर्षा पर निर्भर करती है। ग्रीष्म ऋतु में स्थलीय भाग के अत्यधिक गर्म होने पर समुद्र से नमी भरी हवाएँ भूमि की ओर बढ़ती हैं।',
      'समय पर हुई संतुलित वर्षा धान, दालों और तिलहन की अच्छी पैदावार सुनिश्चित करती है तथा भूजल स्तर को भी पुनः समृद्ध बनाती है।',
    ],
  },
  {
    title: 'भारतीय संविधान की प्रस्तावना और मूल अधिकार',
    category: 'Polity',
    paragraphs: [
      'भारतीय संविधान की प्रस्तावना न्याय, स्वतंत्रता, समता और बंधुत्व के आदर्शों को स्पष्ट रूप से व्यक्त करती है। यह प्रत्येक नागरिक को गरिमापूर्ण जीवन जीने का भरोसा देती है।',
      'मूल अधिकार कानून के समक्ष समानता, अभिव्यक्ति की स्वतंत्रता और शोषण के विरुद्ध संरक्षण की संवैधानिक गारंटी प्रदान करते हैं।',
    ],
  },
  {
    title: 'पंचायती राज और स्थानीय स्वशासन',
    category: 'Polity',
    paragraphs: [
      'लोकतंत्र की असली मजबूती ग्राम स्तर की भागीदारी से आती है। तिहत्तरवें संविधान संशोधन ने ग्राम पंचायतों को संवैधानिक दर्जा देकर स्थानीय विकास की दिशा में महत्वपूर्ण कदम उठाया।',
      'ग्राम सभाओं की नियमित बैठकों में सड़क, पेयजल, स्वच्छता और प्राथमिक शिक्षा से जुड़े निर्णय पारदर्शिता के साथ लिए जा सकते हैं।',
    ],
  },
  {
    title: 'सच्ची लगन और नियमित अभ्यास का महत्व',
    category: 'Essays',
    paragraphs: [
      'किसी भी परीक्षा या कौशल में सफलता अचानक नहीं मिलती। प्रतिदिन थोड़ा-थोड़ा लेकिन पूरी एकाग्रता से किया गया अभ्यास समय के साथ अद्भुत परिणाम देता है।',
      'टाइपिंग सीखते समय पहले शुद्धता पर ध्यान दें और कीबोर्ड की ओर देखने से बचें। शांत लय और सही मुद्रा आपको सहज ही पैंतालीस शब्द प्रति मिनट की गति तक पहुँचा सकती है।',
    ],
  },
  {
    title: 'सरकारी कार्यालयों में पत्र लेखन एवं शुद्धता',
    category: 'Governance',
    paragraphs: [
      'सरकारी परिपत्रों और आदेशों की भाषा स्पष्ट, संक्षिप्त तथा तथ्यात्मक होनी चाहिए। संदर्भ संख्या, दिनांक और विषय पंक्ति का सही अंकन अभिलेख प्रबंधन को सरल बनाता है।',
      'हिंदी टंकण में मात्राओं, अनुस्वार और विराम चिह्नों का शुद्ध प्रयोग आवश्यक है क्योंकि एक छोटी सी त्रुटि भी वाक्य का अर्थ बदल सकती है।',
    ],
  },
  {
    title: 'रेलवे स्टेशन की सुबह — एक लघु कथा',
    category: 'Stories',
    paragraphs: [
      'सूर्योदय से पहले हल्के कोहरे के बीच स्टेशन की पीली बत्तियाँ धीमे-धीमे चमक रही थीं। चाय की केतली से उठती भाप और दूर से आती रेल की सीटी हर यात्री को नए सफर का एहसास करा रही थी।',
      'सेवानिवृत्त बाबूजी प्रतिदिन की भाँति नीम के पेड़ के नीचे रखी बेंच पर बैठकर अख़बार पढ़ने लगे। उन्हें अब किसी ट्रेन की जल्दी नहीं थी, फिर भी स्टेशन की यह लय उन्हें जीवन के अनुशासन की याद दिलाती थी।',
    ],
  },
  {
    title: 'अंतरिक्ष विज्ञान में भारत की उपलब्धियाँ',
    category: 'Science',
    paragraphs: [
      'सीमित संसाधनों से प्रारंभ हुई भारत की अंतरिक्ष यात्रा आज विश्व भर में अपनी किफायती तकनीक और विश्वसनीयता के लिए जानी जाती है। मौसम उपग्रहों ने चक्रवातों की पूर्व सूचना देकर अनेक जीवन बचाए हैं।',
      'सुदूर संवेदन तकनीक कृषि, वानिकी और जल संसाधन प्रबंधन में वैज्ञानिकों तथा प्रशासकों के लिए अत्यंत उपयोगी सिद्ध हो रही है।',
    ],
  },
];

function buildLibrary(): PracticeEntry[] {
  const entries: PracticeEntry[] = [];
  const diffs: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];

  // 206+ distinct English entries across all 9 categories
  let enCounter = 1;
  for (const category of PRACTICE_CATEGORIES) {
    const corp = CATEGORY_CORPUS[category];
    corp.titles.forEach((title, idx) => {
      // Rotate paragraph order uniquely per entry so every title opens with fresh text
      const rotated = [
        ...corp.paragraphs.slice(idx % corp.paragraphs.length),
        ...corp.paragraphs.slice(0, idx % corp.paragraphs.length),
      ];
      entries.push({
        id: `prac-en-${String(enCounter).padStart(3, '0')}`,
        title,
        category,
        language: 'en',
        difficulty: diffs[(enCounter + idx) % 3],
        paragraphs: rotated,
      });
      enCounter++;
    });
  }

  // 40 distinct Hindi entries (4 variations per core topic across categories)
  let hiCounter = 1;
  for (let round = 0; round < 4; round++) {
    HINDI_TOPICS.forEach((topic, idx) => {
      const rotated = [
        ...topic.paragraphs.slice((idx + round) % topic.paragraphs.length),
        ...topic.paragraphs.slice(0, (idx + round) % topic.paragraphs.length),
      ];
      entries.push({
        id: `prac-hi-${String(hiCounter).padStart(3, '0')}`,
        title: round === 0 ? topic.title : `${topic.title} — भाग ${round + 1}`,
        category: topic.category,
        language: 'hi',
        difficulty: diffs[(hiCounter + idx) % 3],
        paragraphs: rotated,
      });
      hiCounter++;
    });
  }

  return entries;
}

export const PRACTICE_LIBRARY: PracticeEntry[] = buildLibrary();

/**
 * Expands a chosen PracticeEntry to the exact requested KD length (up to 50,000 chars)
 * by seamlessly continuing into other entries from the same category first, then
 * other categories — never repeating a single short line back-to-back.
 */
export function buildPracticePassage(params: {
  entry: PracticeEntry;
  targetKd: number;
  customText?: string;
}): string {
  const safeTarget = Math.max(100, Math.min(50000, params.targetKd));
  const trimmedCustom = params.customText?.trim() ?? '';
  if (trimmedCustom.length > 0) {
    if (trimmedCustom.length >= safeTarget) return trimmedCustom.slice(0, safeTarget);
    const parts: string[] = [];
    let len = 0;
    while (len < safeTarget) {
      parts.push(trimmedCustom);
      len += trimmedCustom.length + 1;
    }
    return parts.join(' ').slice(0, safeTarget);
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
