import { HindiLayoutId } from './hindi-layouts';

// Rich, authentic, non-repeating English and Hindi typing content library.
// Every paragraph is unique prose written specifically for government exam aspirants
// and touch-typing learners so long sessions (10–60 min) stay engaging and never loop
// a single sentence back-to-back.

export interface TopicArticle {
  id: string;
  title: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  paragraphs: string[];
}

export const ENGLISH_ARTICLES: TopicArticle[] = [
  {
    id: 'dpi-india',
    title: 'Digital Public Infrastructure in India',
    category: 'Governance',
    difficulty: 'medium',
    paragraphs: [
      'Over the past decade, digital public infrastructure has quietly reshaped how ordinary citizens interact with government departments across India. Whether applying for a caste certificate, checking pension disbursements, or downloading a driving licence, tasks that once required multiple visits to district offices can now be initiated from a modest village service centre or a personal handset.',
      'At the heart of this transformation lies the idea of open, interoperable systems rather than isolated departmental silos. When identity verification, consent-based document sharing, and instant payment rails speak the same technical language, delays shrink dramatically and audit trails become easier for administrators to inspect.',
      'For clerical and data-entry professionals, this shift raises the bar on precision rather than lowering it. A single mistyped account digit, a transposed surname letter, or an omitted date separator can hold up a scholarship or subsidy transfer for weeks. Careful verification habits matter just as much as raw keyboard speed.',
      'As more rural panchayats gain reliable broadband connectivity, regional language interfaces are becoming equally vital. Empowering citizens to read acknowledgements and file grievances in their own script ensures that technological progress strengthens inclusion instead of creating a new divide.',
    ],
  },
  {
    id: 'indian-railways',
    title: 'The Rhythm of Indian Railways',
    category: 'Infrastructure',
    difficulty: 'medium',
    paragraphs: [
      'Every morning before sunrise, thousands of stations across the Indian subcontinent stir to life as passenger expresses, suburban locals, and long-haul freight rakes glide along an immense network of steel tracks. Few public institutions knit together such diverse geographies, climates, and languages into a single daily timetable.',
      'Behind every punctual departure stands an intricate web of station masters, signal engineers, track maintainers, and clerical staff. Shift rosters, wagon manifests, reservation charts, and safety circulars must be logged accurately and circulated without ambiguity so that operations remain smooth even during monsoon disruptions.',
      'Electrification of major corridors and the introduction of modern signalling equipment have steadily raised average freight speeds while lowering reliance on imported diesel. Dedicated freight corridors separate heavy cargo movement from passenger traffic, giving commuters more reliable schedules and helping farmers move perishable produce faster.',
      'For aspirants preparing for railway recruitment tests, accuracy under pressure reflects a genuine workplace reality. When editing keys are restricted during a skill test, candidates learn to trust steady visual scanning and disciplined finger placement rather than frantic backtracking.',
    ],
  },
  {
    id: 'isro-space',
    title: 'Frugal Innovation in Space Exploration',
    category: 'Science & Tech',
    difficulty: 'medium',
    paragraphs: [
      'India began its space journey with modest equipment, bicycles carrying sounding-rocket parts, and a small coastal launch site chosen for its proximity to the magnetic equator. From those humble beginnings emerged a research culture famous worldwide for achieving ambitious scientific goals on disciplined budgets.',
      'Launching weather satellites transformed cyclone forecasting along the eastern coastline, giving coastal administrations precious extra hours to evacuate vulnerable villages. Remote sensing imagery helps agricultural scientists estimate crop acreage, map groundwater aquifers, and spot forest fires before they spread out of control.',
      'Interplanetary missions captured the imagination of an entire generation of students. Designing probes capable of surviving extreme radiation, navigating millions of kilometres through deep space, and executing delicate braking burns requires patient teamwork across propulsion, telemetry, and software verification teams.',
      'The growing participation of university teams and private startups now adds fresh momentum to the launch ecosystem. Small satellites built by young engineers test new imaging sensors and communications hardware, turning space science from a distant headline into an accessible engineering frontier.',
    ],
  },
  {
    id: 'water-conservation',
    title: 'Reviving Urban Lakes and Groundwater',
    category: 'Environment',
    difficulty: 'medium',
    paragraphs: [
      'Many historic Indian towns grew up around carefully engineered tanks, stepwells, and cascading lakes that captured brief monsoon downpours and sustained communities through dry summers. Over recent decades, concrete paving and unplanned expansion severed those old drainage channels, leaving cities exposed to both floods and water scarcity.',
      'Restoring a neglected lake begins with patiently mapping its catchment area, clearing solid waste from feeder drains, and stopping untreated sewage from entering the basin. When native wetland plants return along the edges, they naturally filter silt and provide shelter for kingfishers, herons, and migratory ducks.',
      'At the household level, simple rooftop rainwater harvesting systems redirect clean runoff into recharge pits beneath courtyards and apartment blocks. Even modest buildings can replenish tens of thousands of litres during a single active monsoon season, slowing the steady decline of local borewell levels.',
      'Municipal planners increasingly pair ecological restoration with smart distribution management. Detecting underground pipe leaks early, metering bulk supply lines, and reusing treated greywater in public parks reduce wasteful pumping costs and make urban utilities far more resilient.',
    ],
  },
  {
    id: 'constitution-values',
    title: 'Everyday Meaning of Constitutional Values',
    category: 'Civics',
    difficulty: 'medium',
    paragraphs: [
      'A national constitution is often pictured as a heavy volume kept behind glass in a parliamentary library, yet its real vitality lives in ordinary public spaces. Every time a local office displays a transparent fee chart or hears a citizen complaint without prejudice, abstract words like equality and justice take practical form.',
      'Public institutions depend on trust built through consistency and fairness. Written rules prevent arbitrary decisions, while documented procedures ensure that every applicant is judged by the same clear criteria regardless of background, language, or personal connections.',
      'Citizens share responsibility for keeping civic life healthy. Paying local dues honestly, conserving shared utilities, respecting queues, and verifying facts before forwarding rumours all strengthen the social fabric far more effectively than slogans alone.',
      'Young people entering administrative service inherit a proud tradition of stewardship. Thoughtful record-keeping, courteous speech, and calm problem-solving at the front desk often define how a resident feels about the entire system of governance.',
    ],
  },
  {
    id: 'rural-health',
    title: 'Strengthening Primary Healthcare Access',
    category: 'Health',
    difficulty: 'easy',
    paragraphs: [
      'Good health begins close to home, long before a patient ever needs a large city hospital. Village health centres play a quiet but vital role by offering checkups, maternal care, childhood vaccines, and simple advice on clean drinking water and balanced nutrition.',
      'Community health workers walk through lanes and fields each week to keep families informed. They remember due dates for visits, encourage expectant mothers to eat well, and guide elderly residents toward regular blood pressure and sugar screenings.',
      'When digital health records are maintained neatly, doctors at referral clinics can quickly review past prescriptions and allergy notes. That clear background saves precious minutes during emergencies and avoids repeating expensive diagnostic tests unnecessarily.',
      'Clean habits such as washing hands before meals, keeping surroundings free of standing water, and sleeping under nets during rainy months prevent countless avoidable illnesses. Small daily steps protect an entire neighbourhood far better than late cures.',
    ],
  },
  {
    id: 'financial-habits',
    title: 'Simple Habits for Financial Confidence',
    category: 'Economy',
    difficulty: 'easy',
    paragraphs: [
      'Managing money wisely does not require complicated charts or secret market tips. It starts with writing down what you earn, separating essential monthly needs from sudden wants, and keeping a small emergency reserve aside for unexpected expenses.',
      'Compounding rewards patience more than excitement. Setting aside a modest amount every month in a safe, disciplined account gradually grows into a cushion that brings genuine peace of mind during career transitions or family milestones.',
      'Learning to read loan terms carefully saves people from costly surprises. Comparing interest rates, checking processing fees, and avoiding borrowed money for short-lived luxuries keep household budgets calm and predictable through changing seasons.',
      'In an era of instant digital transfers, security awareness is part of financial literacy. Never share one-time passwords over phone calls, double-check recipient names before confirming payments, and review monthly statements for unfamiliar entries.',
    ],
  },
  {
    id: 'focus-and-mastery',
    title: 'The Quiet Power of Consistent Practice',
    category: 'Self-Improvement',
    difficulty: 'easy',
    paragraphs: [
      'People often assume that fast typists possess unusually quick hands, yet the real difference usually comes from calm, steady focus. When the mind stops rushing ahead in panic, the fingers begin moving smoothly from one familiar pattern to the next.',
      'Twenty-five minutes of attentive practice every single morning builds stronger memory than a tiring three-hour marathon once a week. During sleep, the brain quietly organizes repeated finger paths so that the same words feel lighter and easier the following day.',
      'Early mistakes are helpful signposts rather than failures. Whenever a certain pair of letters causes hesitation, slowing down slightly to strike both keys cleanly teaches the hand the right motion. Rushing over errors only reinforces the wrong habit.',
      'Comfort matters during long study sessions. Sitting upright with relaxed shoulders, keeping both feet flat on the floor, and taking a brief pause to blink and stretch every ten minutes protect both stamina and accuracy.',
    ],
  },
  {
    id: 'smart-agriculture',
    title: 'Modern Tools in Traditional Farming',
    category: 'Agriculture',
    difficulty: 'medium',
    paragraphs: [
      'Agriculture remains the livelihood of millions of households across the country, blending generations of inherited seasonal wisdom with practical modern tools. Soil testing cards now help farmers measure exact nutrient deficiencies before applying fertilizers, cutting input costs while protecting long-term soil fertility.',
      'Drip irrigation lines deliver moisture directly to plant roots instead of flooding entire fields under the afternoon sun. In semi-arid districts, this careful method stretches limited pond water across a larger area and keeps weeds in check naturally.',
      'Digital mandi platforms let growers compare live auction prices across neighbouring towns before loading their harvest onto trucks. Transparent weighing and direct account settlements reduce post-harvest disputes and encourage fairer returns for hard seasonal labour.',
      'Farmer producer organizations also pool resources to buy quality seeds, hire harvesters together, and set up modest cold-storage rooms. Collective planning helps small landholders withstand unpredictable weather and negotiate steadily with larger buyers.',
    ],
  },
  {
    id: 'office-correspondence',
    title: 'Clarity in Official Correspondence',
    category: 'Administration',
    difficulty: 'hard',
    paragraphs: [
      'Memorandum No. 14/2026-Estt.(B), dated 28/12/2026, reminds all attached offices that quarterly Utilization Certificates (UCs) must reconcile opening balances, fresh grants-in-aid, and unspent allocations down to the exact rupee-for instance, Rs. 4,82,750.00-before 15/01/2027.',
      'Drafting crisp official letters requires stripping away vague phrasing. Reference numbers such as TS-2026/HR/049-Rev.2, precise dates in DD/MM/YYYY format, and clearly numbered action points allow busy officers to approve proposals without returning files for routine clarification.',
      'When transcribing committee minutes, punctuation marks carry legal weight. Misplacing a comma in a clause, omitting a hyphen in a compound post title like "Junior Accounts Assistant-cum-Typist," or swapping uppercase acronyms (OBC/EWS/PwBD) can alter interpretation during audit scrutiny.',
      'Under Section 8(1)(j) and allied archival directives, confidential personal data-including PAN, bank IFSC codes, and residential addresses-must be handled strictly on authorized workstations, with periodic log reviews verifying compliance across every clerical desk.',
    ],
  },
  {
    id: 'cyber-hygiene',
    title: 'Practical Cybersecurity for Everyday Work',
    category: 'Technology',
    difficulty: 'hard',
    paragraphs: [
      'Modern offices process thousands of emails, PDF circulars, and spreadsheet attachments every week. Phishing campaigns exploit routine urgency-mimicking HR notices, tax refunds, or IT password resets-to trick rushed staff into clicking forged URLs or opening macro-enabled files.',
      'Strong authentication combines long, memorable passphrases with hardware keys or app-based multi-factor codes (TOTP). Reusing a single password across personal shopping portals and official e-Office dashboards turns one minor breach into an enterprise-wide incident.',
      'Regular offline backups follow the practical 3-2-1 rule: keep three copies of critical records, across two distinct storage media, with at least one copy isolated offline. When ransomware strikes an unpatched workstation, verified backups cut recovery time from weeks to hours.',
      'Routine software patching, least-privilege folder permissions, and calm skepticism toward unexpected urgency form the strongest defensive layer. Technology blocks many automated probes, yet alert human judgement remains indispensable at every desk.',
    ],
  },
  {
    id: 'renewable-grid',
    title: 'Balancing Sun, Wind, and the Power Grid',
    category: 'Energy',
    difficulty: 'hard',
    paragraphs: [
      'Integrating gigawatts of utility-scale solar parks and offshore wind turbines poses a fascinating engineering challenge: supply peaks when clouds clear or winds gust, whereas household demand spikes sharply between 18:30 and 22:00 hrs across summer evenings.',
      'Grid operators maintain frequency close to 50.00 Hz by pairing weather forecasting models with pumped-hydro reservoirs, lithium-iron-phosphate (LFP) battery banks, and fast-ramping peaking units. Real-time SCADA telemetry samples substation loads several times per second.',
      'On the consumer side, smart time-of-day tariffs encourage factories, cold-storage plants, and electric-vehicle depots to shift flexible charging loads toward sunny midday windows-lowering wholesale energy costs while reducing curtailment across desert transmission lines.',
      'Transparent regulatory filings (Form D-4, Annexure-II) track aggregate technical and commercial (AT&C) losses district by district, helping state utilities prioritize feeder upgrades, capacitor banks, and automated billing accuracy.',
    ],
  },
  {
    id: 'rivers-geography',
    title: 'Following the Great Rivers of India',
    category: 'Geography',
    difficulty: 'easy',
    paragraphs: [
      'From icy mountain valleys in the far north to warm sandy deltas along the coast, mighty rivers have guided where people settle, farm, and build towns for thousands of years. Each river carries fresh soil from steep slopes and spreads it gently across wide plains.',
      'Along the riverbanks grow orchards, paddy fields, and shady banyan trees where travellers pause to rest. Morning boats carry baskets of fresh vegetables across quiet currents while temples and markets echo with familiar daytime sounds.',
      'Different seasons transform the same river completely. In late spring the water runs clear and shallow over smooth pebbles, whereas monsoon clouds swell the channel into a broad brown ribbon rushing swiftly toward the sea.',
      'Caring for these shared waterways means planting trees along eroded banks, keeping plastic out of drains, and remembering that towns downstream drink the very same water that passes past our own bridges.',
    ],
  },
  {
    id: 'libraries-learning',
    title: 'Why Quiet Libraries Still Matter',
    category: 'Education',
    difficulty: 'easy',
    paragraphs: [
      'In a noisy world filled with flashing notifications, stepping into a quiet reading room feels like taking a deep breath. Long wooden tables, rows of well-used books, and gentle afternoon light invite the mind to slow down and truly understand an idea.',
      'Students preparing for competitive exams often discover that studying beside other focused learners builds quiet discipline. You do not need to speak a word; simply seeing someone turn pages steadily encourages you to stay with your own chapter.',
      'Good libraries open doors for everyone equally. A young aspirant from a modest home gains access to the same history volumes, science guides, and daily newspapers as a student living in the biggest city.',
      'Building a small daily reading habit improves vocabulary, spelling, and concentration all at once. Those three skills silently lift your accuracy on typing tests because your eyes recognize complete words effortlessly.',
    ],
  },
  {
    id: 'heritage-architecture',
    title: 'Stone, Symmetry, and Timeless Craft',
    category: 'Culture',
    difficulty: 'medium',
    paragraphs: [
      'Across Rajasthan, Gujarat, Tamil Nadu, and Madhya Pradesh, centuries-old forts, temples, and stepwells continue to awe visitors with their precision. Carved sandstone screens soften harsh summer glare while inviting cool cross-breezes through quiet stone corridors.',
      'Artisans working long before modern computers mastered geometry, acoustics, and natural drainage. Some courtyards channel every raindrop from carved roofs into deep underground cisterns, keeping drinking water cool throughout blistering May afternoons.',
      'Preserving heritage structures requires patient conservation rather than hurried renovation. Skilled masons match traditional lime mortar, document fragile carvings with careful measurements, and balance visitor walkways so fragile floors survive another century.',
      'Tourism grounded in respect supports local weavers, potters, guides, and eateries. When travellers pause to learn the stories behind each arch and mural, history stops feeling like a textbook date and comes vividly alive.',
    ],
  },
  {
    id: 'sports-discipline',
    title: 'Lessons from the Track and Court',
    category: 'Sports',
    difficulty: 'easy',
    paragraphs: [
      'Every athlete who steps onto a running track knows that races are won months earlier during quiet morning practice sessions. There are no crowds cheering at dawn, only steady laps, sore muscles, and small improvements recorded in a notebook.',
      'Warm-ups prepare both body and attention before the whistle blows. Jumping straight into full speed invites strain, while calm stretching and rhythmic breathing allow movement to stay sharp right through the final stretch.',
      'Good competitors learn quickly from close losses. Instead of blaming the weather or the referee, they look honestly at which turn slowed them down and adjust their training plan for the very next week.',
      'Whether preparing for a marathon or a ten-minute typing test, composure under a ticking clock is a trainable skill. Trusting your routine keeps nerves steady when every second counts.',
    ],
  },
];

export const HINDI_ARTICLES: TopicArticle[] = [
  {
    id: 'hi-dpi',
    title: 'डिजिटल सार्वजनिक सेवाएँ और नागरिक सुविधा',
    category: 'शासन',
    difficulty: 'medium',
    paragraphs: [
      'पिछले कुछ वर्षों में डिजिटल सार्वजनिक सेवाओं ने आम नागरिकों के लिए सरकारी कार्यालयों के कामकाज को काफी सरल बना दिया है। प्रमाणपत्रों के आवेदन से लेकर छात्रवृत्ति और पेंशन के वितरण तक, ऑनलाइन पोर्टलों ने समय की बचत के साथ पारदर्शिता भी बढ़ाई है।',
      'पहले किसी छोटे से दस्तावेज़ के सत्यापन के लिए कई बार दफ्तरों के चक्कर लगाने पड़ते थे। अब एक ही मंच पर पहचान सत्यापन, डिजिटल हस्ताक्षर और आवेदन की स्थिति की जानकारी आसानी से उपलब्ध हो जाती है।',
      'लिपिक और डेटा प्रविष्टि कर्मचारियों के लिए इस व्यवस्था में शुद्धता का महत्व और भी बढ़ गया है। नाम की वर्तनी, जन्म तिथि या खाता संख्या में एक छोटी सी त्रुटि किसी लाभार्थी की सहायता राशि को कई सप्ताह तक रोक सकती है।',
      'नियमित अभ्यास से उंगलियाँ कीबोर्ड पर स्वतः सही स्थान पर पहुँचती हैं। शांत मन और संतुलित लय के साथ टाइप करने से गति तथा शुद्धता दोनों में स्वाभाविक रूप से निखार आता है।',
    ],
  },
  {
    id: 'hi-railways',
    title: 'भारतीय रेलवे और दैनिक अनुशासन',
    category: 'बुनियादी ढाँचा',
    difficulty: 'medium',
    paragraphs: [
      'प्रतिदिन सूर्योदय से पहले ही देश भर के रेलवे स्टेशन यात्रियों और मालगाड़ियों की चहल-पहल से जीवंत हो उठते हैं। यह विशाल नेटवर्क पहाड़ों, मैदानों और तटीय क्षेत्रों को एक साझा समय-सारिणी से जोड़ता है।',
      'हर सुरक्षित यात्रा के पीछे स्टेशन मास्टर, सिग्नल इंजीनियर, लोको पायलट और कार्यालय कर्मचारियों की सतत मेहनत होती है। आरक्षण सूचियाँ, ड्यूटी रोस्टर और सुरक्षा परिपत्र बिल्कुल सही ढंग से तैयार किए जाते हैं।',
      'विद्युतीकरण और आधुनिक सिग्नल प्रणाली ने ट्रेनों की औसत गति और विश्वसनीयता में सुधार किया है। समर्पित माल ढुलाई मार्गों से किसानों की फसल और औद्योगिक सामग्री समय पर बाज़ार तक पहुँच पाती है।',
      'रेलवे की टाइपिंग परीक्षा में धैर्य और सटीकता की विशेष भूमिका होती है। जब संपादन कुंजियाँ सीमित होती हैं, तब प्रत्येक वर्ण को सोच-समझकर और सही मात्रा के साथ दबाना सफलता की कुंजी बनता है।',
    ],
  },
  {
    id: 'hi-environment',
    title: 'जल संरक्षण और हरित नगर',
    category: 'पर्यावरण',
    difficulty: 'easy',
    paragraphs: [
      'भारत के अनेक प्राचीन नगर तालाबों, बावड़ियों और झीलों के सहारे बसे थे। वर्षा के जल को संजोकर रखने की इस परंपरा से गर्मी के मौसम में भी लोगों को पर्याप्त पेयजल मिल जाता था।',
      'आज शहरों के बढ़ते विस्तार के कारण प्राकृतिक जल स्रोत सिकुड़ने लगे हैं। इसलिए छत से वर्षा जल संचयन, झीलों की सफ़ाई और नालों के संरक्षण की दिशा में सामूहिक प्रयास अत्यंत आवश्यक हैं।',
      'प्रत्येक परिवार अपने स्तर पर छोटे कदम उठा सकता है। नल बंद रखने, रसोई के पानी का उपयोग पौधों में करने और आसपास अधिक पेड़ लगाने से पर्यावरण सुरक्षित रहता है।',
      'स्वच्छ हवा और पर्याप्त जल आने वाली पीढ़ी के लिए सबसे मूल्यवान उपहार हैं। जागरूक नागरिक ही अपने शहर को स्वस्थ और सुंदर बना सकते हैं।',
    ],
  },
  {
    id: 'hi-study-habits',
    title: 'नियमित अभ्यास और एकाग्रता की शक्ति',
    category: 'शिक्षा',
    difficulty: 'easy',
    paragraphs: [
      'किसी भी कौशल में निपुणता एक दिन में नहीं मिलती, बल्कि छोटे-छोटे दैनिक प्रयासों से बनती है। यदि कोई विद्यार्थी प्रतिदिन केवल आधे घंटे पूरी एकाग्रता से टाइपिंग का अभ्यास करे, तो कुछ ही सप्ताह में उसकी गति स्पष्ट रूप से बढ़ जाती है।',
      'शुरुआत में कीबोर्ड की ओर न देखकर सही उंगली की स्थिति सीखना थोड़ा कठिन लग सकता है। लेकिन थोड़ा धैर्य रखने पर मस्तिष्क हर कुंजी का स्थान स्वतः याद कर लेता है।',
      'गति बढ़ाने की जल्दी में गलतियाँ करना एक सामान्य भूल है। पहले पचानवे प्रतिशत से अधिक शुद्धता का लक्ष्य रखें, क्योंकि साफ़ और सही टाइपिंग के साथ गति अपने आप आ जाती है।',
      'अभ्यास के समय पीठ सीधी रखें, कंधों को ढीला छोड़ें और प्रत्येक दस मिनट बाद आँखों को हल्का विश्राम दें। सही मुद्रा लंबे समय तक थकान से बचाती है।',
    ],
  },
  {
    id: 'hi-office',
    title: 'सरकारी कार्यालयों में पत्र लेखन',
    category: 'प्रशासन',
    difficulty: 'hard',
    paragraphs: [
      'सरकारी कार्यालयों में जारी किए जाने वाले प्रत्येक परिपत्र, ज्ञापन और आदेश की भाषा स्पष्ट, संक्षिप्त तथा तथ्यात्मक होनी चाहिए। संदर्भ संख्या, दिनांक और विषय पंक्ति का सही अंकन अभिलेख प्रबंधन को सुगम बनाता है।',
      'हिंदी टंकण में मात्राओं (ि, ी, ु, ू), अनुस्वार (ं), चंद्रबिंदु (ँ) और संयुक्ताक्षरों का शुद्ध प्रयोग अत्यंत महत्वपूर्ण है। विराम चिह्नों की छोटी सी अशुद्धि वाक्य के अर्थ को बदल सकती है।',
      'विभागीय बैठकों का कार्यवृत्त तैयार करते समय सभी निर्णय और समय-सीमाएँ बिंदुवार लिखनी चाहिए। इससे संबंधित अधिकारियों को आगामी कार्रवाई करने में किसी प्रकार का भ्रम नहीं रहता।',
      'उच्च न्यायालय तथा राज्य स्तरीय प्रतियोगी परीक्षाओं में अभ्यर्थी से इसी कार्यालयी गुणवत्ता की अपेक्षा की जाती है। नियमित गद्यांश अभ्यास आपको परीक्षा कक्ष में आत्मविश्वास देता है।',
    ],
  },
  {
    id: 'hi-isro',
    title: 'अंतरिक्ष विज्ञान में भारत की प्रगति',
    category: 'विज्ञान',
    difficulty: 'medium',
    paragraphs: [
      'सीमित संसाधनों से प्रारंभ हुई भारत की अंतरिक्ष यात्रा आज विश्व भर में अपनी किफायती तकनीक और सफलता के लिए पहचानी जाती है। मौसम उपग्रहों ने चक्रवातों की सटीक पूर्व सूचना देकर अनेक जीवन बचाए हैं।',
      'सुदूर संवेदन उपग्रह फसलों के क्षेत्रफल, भूजल स्तर और वन क्षेत्रों की निगरानी में वैज्ञानिकों की सहायता करते हैं। इन आंकड़ों से कृषि योजनाओं को अधिक प्रभावी ढंग से लागू किया जा सकता है।',
      'युवा वैज्ञानिकों और विश्वविद्यालयों की बढ़ती भागीदारी ने इस क्षेत्र को नई ऊर्जा दी है। छोटे उपग्रह अब शिक्षा और पर्यावरण अध्ययन में भी उपयोगी भूमिका निभा रहे हैं।',
      'धैर्य, टीम भावना और सटीक गणना किसी भी बड़े लक्ष्य को संभव बना देती है। यही नियम परीक्षा की तैयारी पर भी समान रूप से लागू होता है।',
    ],
  },
];

// Deterministic pseudo-random helper so SSR/CSR stay consistent when seeded.
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], rand: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const DRILL_BANKS: Record<string, string[]> = {
  'home-fj': [
    'fff', 'jjj', 'fjf', 'jfj', 'ff', 'jj', 'fj', 'jf', 'fffj', 'jjjf', 'fjjf', 'jffj',
  ],
  'home-dk': [
    'ddd', 'kkk', 'fjdk', 'dkjf', 'df', 'jk', 'fd', 'kj', 'ddkk', 'kkdd', 'fdkj', 'jkdf', 'dk', 'kd',
  ],
  'home-sl': [
    'sss', 'lll', 'sldf', 'lkjf', 'sl', 'ls', 'ssll', 'llss', 'dskl', 'sldk', 'fjls', 'jlsd', 'lkds', 'sdlk',
  ],
  'home-a-semi': [
    'aaa', ';;;', 'asdf', 'jkl;', 'ask', 'all', 'alas', 'dad', 'ads', 'add', 'lass', 'salad', 'flask', 'fall', 'sad', 'lad',
  ],
  'home-left': [
    'asdf', 'fdsa', 'aass', 'ddff', 'afsd', 'fdas', 'dad', 'sad', 'fad', 'add', 'ads', 'sass', 'daft', 'fast', 'last',
  ],
  'home-right': [
    'jkl;', ';lkj', 'jjkk', 'll;;', 'jklj', 'lk;j', 'jk;l', 'l;jk', 'kjl;', 'lklj', 'jlk;', 'jjll',
  ],
  'home-full': [
    'ask', 'dad', 'sad', 'lad', 'fall', 'all', 'salad', 'flask', 'glad', 'half', 'dash', 'gash', 'hash', 'lash', 'jag', 'lag', 'flag', 'glass', 'shall', 'slash', 'fads', 'lads', 'dads', 'flash', 'hall', 'gala',
  ],
  'top-core': [
    'fire', 'ride', 'like', 'side', 'kid', 'red', 'led', 'fed', 'use', 'due', 'rule', 'file', 'life', 'desk', 'risk', 'free', 'tree', 'true', 'user', 'sure',
  ],
  'top-row': [
    'quit', 'were', 'try', 'you', 'our', 'trip', 'power', 'write', 'quiet', 'type', 'port', 'true', 'wire', 'your', 'tour', 'rope', 'pure', 'poetry', 'query', 'route', 'equip', 'upper', 'tower', 'prior', 'require', 'report', 'export', 'proper', 'pretty', 'thirty', 'writer', 'pretty', 'quote', 'outer', 'utter', 'error', 'reply', 'entry', 'orbit', 'ivory', 'tower', 'worth', 'youth', 'royal', 'equity', 'output', 'petty', 'troop',
  ],
  'bottom-core': [
    'can', 'man', 'van', 'came', 'name', 'same', 'line', 'mine', 'fine', 'nine', 'main', 'claim', 'calm', 'scan', 'mice', 'nice', 'vine', 'coin', 'join', 'mind',
  ],
  'bottom-row': [
    'zinc', 'box', 'cave', 'van', 'ban', 'man', 'zoom', 'calm', 'exam', 'next', 'move', 'name', 'beam', 'comb', 'navy', 'envy', 'numb', 'vex', 'maze', 'civic', 'cabin', 'venom', 'index', 'exact', 'zebra', 'mix', 'zero', 'zone', 'voice', 'bench', 'branch', 'combine', 'number', 'common', 'manual', 'member', 'maximum', 'minimum', 'balance', 'confirm', 'submit', 'convex', 'mobile', 'vacuum',
  ],
  'combined-rows': [
    'combine', 'power', 'next', 'write', 'calm', 'export', 'branch', 'confirm', 'number', 'member', 'verify', 'compute', 'provide', 'welcome', 'outcome', 'venture', 'improve', 'connect', 'context', 'convert', 'network', 'browser', 'monitor', 'minimum', 'maximum', 'balance', 'percent', 'project', 'promote', 'prepare', 'extreme', 'example', 'examine', 'execute', 'victory', 'journey', 'century', 'quality', 'require', 'request',
  ],
  'shift-caps': [
    'India', 'Delhi', 'Mumbai', 'Jaipur', 'Bhopal', 'Lucknow', 'Pune', 'Kochi', 'Shimla', 'Assam', 'Kerala', 'Punjab', 'Bihar', 'Gujarat', 'Rajasthan', 'Odisha', 'Sikkim', 'Ladakh', 'Varanasi', 'Bengaluru', 'Hyderabad', 'Kolkata', 'Chennai', 'Ganga', 'Yamuna', 'Himalaya', 'Monday', 'Wednesday', 'Friday', 'January', 'August', 'December',
    'Aarav', 'Ananya', 'Vikram', 'Priya', 'Rohan', 'Meera', 'Kabir', 'Neha', 'Arjun', 'Kavita', 'Siddharth', 'Pooja', 'Aditya', 'Ritu', 'Nikhil', 'Shreya',
    'Justice', 'Freedom', 'Courage', 'Wisdom', 'Honesty', 'Patience', 'Respect', 'Balance', 'Focus', 'Clarity', 'Progress', 'Victory', 'Harmony', 'Discipline', 'Practice', 'Precision',
    'Officer', 'Director', 'Engineer', 'Teacher', 'Doctor', 'Scientist', 'Auditor', 'Inspector', 'Secretary', 'Manager', 'Analyst', 'Clerk', 'Typist', 'Architect',
    'Physics', 'History', 'Biology', 'Algebra', 'Grammar', 'Finance', 'Banking', 'Railway', 'Aviation', 'Energy', 'Climate', 'Forest', 'Ocean', 'Desert', 'Summit', 'Valley',
    'Keyboard', 'Monitor', 'Browser', 'Network', 'Server', 'Database', 'Document', 'Archive', 'Report', 'Circular', 'Gazette', 'Budget', 'Receipt', 'Voucher', 'Passport', 'Library',
    'SSC', 'RRB', 'AIIMS', 'LDC', 'JSA', 'DEO', 'CBTST', 'DEST', 'UR', 'OBC', 'EWS', 'ISRO', 'UPSC', 'BSSC', 'RSSB', 'DSSSB', 'UPSSSC',
  ],
  'common-words': [
    'the', 'and', 'for', 'that', 'with', 'this', 'from', 'have', 'they', 'will', 'what', 'when', 'make', 'like', 'time', 'just', 'know', 'take', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'other', 'than', 'then', 'work', 'first', 'well', 'even', 'want', 'give', 'most', 'very', 'after', 'back', 'only', 'over', 'think', 'also', 'come', 'should', 'place', 'world', 'still', 'house', 'small', 'found', 'great', 'right', 'every', 'under', 'never', 'while', 'might', 'story', 'about', 'paper', 'clear', 'check', 'point', 'order', 'state', 'daily', 'learn', 'speed', 'build',
  ],
  'bigrams': [
    'there', 'their', 'other', 'water', 'winter', 'inner', 'another', 'father', 'mother', 'gather', 'rather', 'letter', 'better', 'butter', 'matter', 'summer', 'dinner', 'winner', 'runner', 'sister', 'master', 'faster', 'center', 'finger', 'longer', 'strong', 'change', 'chance', 'charge', 'branch', 'method', 'growth', 'smooth', 'rhythm', 'simple', 'sample', 'office', 'notice', 'action', 'nation', 'motion', 'station', 'reason', 'season', 'person', 'lesson', 'moment', 'common',
  ],
  'phrases': [
    'in the morning', 'on the table', 'with a smile', 'for the first time', 'step by step', 'every single day', 'keep your eyes up', 'steady and clean', 'across the country', 'before the deadline', 'at the same time', 'after a short break', 'ready for the test', 'focus on accuracy',
  ],
  'numbers-symbols': [
    'Circular No. 48/2026 dated 27/12/2026:',
    'Amount: Rs. 14,500.00 (Fourteen Thousand Five Hundred).',
    'Order #TS-2026/089 - Approved [Category: UR/OBC/EWS].',
    'Reference: File 12(3)/Estt.-B/2026, page 7 & 8.',
    'Phone: +91-98765-43210; Code: A9-B4-C7.',
    'Target: 45 WPM @ 96.5% accuracy (10:00 min).',
    'Batch 2026-A: 120 candidates, 108 qualified (90%).',
    'Invoice #INV-4091 | GST @ 18% = Rs. 2,340.50.',
    'Date range: 01/04/2026 to 31/03/2027 (FY 2026-27).',
    'Memo 77/Fin-II: Total = 1,285 + 740 - 125 = 1,900.',
  ],
};

const HINDI_DRILL_BANKS: Record<string, string[]> = {
  // Strictly Home Row index fingers (र, ह, क, ि, ी, ा) for Remington
  'hi-m1-index': [
    'हर', 'कर', 'रह', 'रहा', 'कहा', 'हरि', 'हीरा', 'की', 'का', 'राह', 'किर', 'रिहा',
  ],
  // Strictly Home Row index fingers (प, र, क, त, ि, ु) for InScript
  'hi-m1-inscript-index': [
    'पर', 'रप', 'कर', 'पक', 'कप', 'परक', 'रुक', 'पति', 'रति', 'करत', 'तप', 'तरि',
  ],
  // Strictly Home Row middle & ring fingers (स, े, क, ा + index) for Remington
  'hi-m1-mid': [
    'कर', 'सर', 'हर', 'सही', 'कसा', 'रस', 'किस', 'सिर', 'रेस', 'सेर', 'केस', 'सारा', 'हरे', 'सरे', 'काकी', 'सीस', 'केक',
  ],
  // Strictly Home Row middle & ring fingers (े, ्, र, क, त, च) for InScript
  'hi-m1-inscript-mid': [
    'कर', 'तर', 'चर', 'रेत', 'केत', 'चेत', 'कतर', 'रक्त', 'तक', 'करत', 'चरित', 'पति', 'कट',
  ],
  // Strictly Full Home Row (ं, े, क, ि, ह, ी, र, ा, स, य, श) for Remington
  'hi-m1-full': [
    'कर', 'सर', 'हर', 'रस', 'यश', 'सही', 'कहा', 'रहा', 'हंस', 'कंस', 'रंस', 'यस', 'हिया', 'किया', 'सरस', 'हरा', 'रेस', 'केस',
  ],
  // Strictly Full Home Row (ो, े, ्, ि, ु, प, र, क, त, च, ट) for InScript
  'hi-m1-inscript-full': [
    'पर', 'कर', 'तर', 'चर', 'टर', 'कट', 'पक', 'रुक', 'चुक', 'चोट', 'रोक', 'टोक', 'पोत', 'कोप', 'तप', 'पट', 'कपट',
  ],
  // Strictly Home + Top Row (म, त, ज, ल, न, प, व, च, ख, ु, ू)
  'hi-m2-top': [
    'काम', 'नाम', 'राम', 'ताला', 'माला', 'जल', 'नल', 'चल', 'कल', 'पल', 'मल', 'तन', 'मन', 'जन', 'पान', 'मान', 'चमन', 'नमन', 'कमल', 'पवन',
  ],
  // Strictly Home + Top Row Matra Pairs (ि/ी, ु/ू)
  'hi-m2-matra': [
    'कुल', 'कूल', 'मिल', 'मील', 'सिर', 'सीर', 'रवि', 'कवि', 'हरि', 'मति', 'रति', 'सुमन', 'कुसुम', 'पुर', 'पूर', 'चूर', 'सूर', 'तीर', 'नीर', 'पीर', 'वीर', 'क का कि की कु कू',
  ],
  // Strictly Home + Top Row Mixed Words
  'hi-m2-mixed': [
    'कमल', 'नमन', 'चमन', 'सुमन', 'पवन', 'रमन', 'ममता', 'सरिता', 'कविता', 'लता', 'हवा', 'लावा', 'मिलाना', 'चलाना', 'पकाना', 'लहराना',
  ],
  // Now Bottom Row unlocked (ग, ब, अ, इ, द, उ, ए, ण, ध)
  'hi-m3-bottom': [
    'मन', 'वन', 'धन', 'जन', 'गम', 'नम', 'दम', 'सम', 'बम', 'कम', 'बादल', 'गाजर', 'इधर', 'उधर', 'एक', 'गगन', 'दया', 'बहन',
  ],
  'hi-m3-punct': [
    'राम घर गया।', 'सीता ने फल खाया।', 'समय पर कार्य पूरा करो।', 'क्या आप तैयार हैं?', 'हाँ, हम नियमित अभ्यास करते हैं।', 'नियमित प्रयास से गति बढ़ती है।',
  ],
  'hi-m4-vowels': [
    'आकाश', 'ईमानदारी', 'ऊँचाई', 'एकता', 'औरत', 'आदर', 'इमारत', 'ईश्वर', 'उपहार', 'ऊर्जा', 'ऐनक', 'ओखली',
  ],
  'hi-m4-nasal': [
    'चाँद', 'गाँव', 'हँसी', 'आँख', 'पाँच', 'दाँत', 'ज़मीन', 'फ़ैसला', 'क़लम', 'बाज़ार', 'इंतज़ार', 'काग़ज़', 'रंग', 'संग', 'अंग',
  ],
  'hi-m5-halant': [
    'सत्य', 'न्याय', 'स्थान', 'राज्य', 'स्वास्थ्य', 'मुख्य', 'लक्ष्य', 'वाक्य', 'पुस्तक', 'अध्यक्ष', 'सदस्य', 'उत्तम', 'महत्त्व',
  ],
  'hi-m5-conjuncts': [
    'कर्म', 'धर्म', 'कार्य', 'प्रकाश', 'क्रम', 'क्षेत्र', 'पत्र', 'ज्ञान', 'श्रम', 'सूर्य', 'पर्वत', 'प्रथम', 'ग्रह', 'विज्ञान', 'प्रशासन',
  ],
  'hi-m6-vocab': [
    'आवेदन', 'पत्र', 'प्रमाणपत्र', 'छात्रवृत्ति', 'पेंशन', 'वितरण', 'कार्यालय', 'अभिलेख', 'सत्यापन', 'अधिकारी', 'विभाग', 'परिपत्र', 'आदेश', 'नियुक्ति', 'अधिसूचना', 'प्रस्ताव',
  ],
  'hi-m6-sentences': [
    'कार्यालय के सभी अभिलेख समय पर सत्यापित किए जाते हैं।',
    'प्रत्येक आवेदन पत्र की जांच निर्धारित नियमों के अनुसार की जाती है।',
    'नियमित अभ्यास से हिंदी टंकण में गति और शुद्धता दोनों बढ़ती हैं।',
    'डिजिटल पोर्टल के माध्यम से नागरिकों को त्वरित सेवाएँ प्राप्त होती हैं।',
  ],
  'hi-numbers': [
    'परिपत्र संख्या 48/2026 दिनांक 01/01/2027 - राशि रु. 14,500.00।',
    'आदेश क्रमांक TS-2027/089 - श्रेणी: सामान्य / अन्य पिछड़ा वर्ग।',
    'लक्ष्य: 45 शब्द प्रति मिनट (95% शुद्धता, 10:00 मिनट)।',
    'बैच 2027-अ: कुल 120 अभ्यर्थी, 108 उत्तीर्ण (90%)।',
  ],
};

function detectHindiDrillKey(
  lessonKey: string,
  title: string,
  layout?: HindiLayoutId
): string | null {
  const hay = `${lessonKey} ${title}`.toLowerCase();
  const isInScript = layout === 'mangal-inscript';
  if (hay.includes('hi-bridge-1')) return isInScript ? 'hi-m1-inscript-full' : 'hi-m1-full';
  if (hay.includes('hi-bridge-2')) return 'hi-m2-matra';
  if (hay.includes('hi-bridge-3')) return 'hi-m5-conjuncts';
  if (hay.includes('hi-m1-l1') || hay.includes('index fingers')) {
    return isInScript ? 'hi-m1-inscript-index' : 'hi-m1-index';
  }
  if (hay.includes('hi-m1-l2') || hay.includes('middle & ring')) {
    return isInScript ? 'hi-m1-inscript-mid' : 'hi-m1-mid';
  }
  if (hay.includes('hi-m1-l3') || hay.includes('hi-key-lab') || hay.includes('hi-blind-keys') || hay.includes('कुंजी अभ्यास') || hay.includes('ब्लाइंड कीज़')) {
    return isInScript ? 'hi-m1-inscript-full' : 'hi-m1-full';
  }
  if (hay.includes('hi-m2-l1') || hay.includes('left & right hand top row')) return 'hi-m2-top';
  if (hay.includes('hi-m2-l2') || hay.includes('matra pairs')) return 'hi-m2-matra';
  if (hay.includes('hi-m2-l3') || hay.includes('mixed row simple')) return 'hi-m2-mixed';
  if (hay.includes('hi-m3-l1') || hay.includes('bottom row consonants')) return 'hi-m3-bottom';
  if (hay.includes('hi-m3-l2') || hay.includes('purna viram')) return 'hi-m3-punct';
  if (hay.includes('hi-m4-l1') || hay.includes('independent vowels')) return 'hi-m4-vowels';
  if (hay.includes('hi-m4-l2') || hay.includes('nasal marks') || hay.includes('nukta')) return 'hi-m4-nasal';
  if (hay.includes('hi-m5-l1') || hay.includes('halant')) return 'hi-m5-halant';
  if (hay.includes('hi-m5-l2') || hay.includes('hi-weak-key-clinic') || hay.includes('reph') || hay.includes('कमज़ोर कुंजी')) return 'hi-m5-conjuncts';
  if (hay.includes('hi-m6-l1') || hay.includes('hi-word-builder') || hay.includes('clerical') || hay.includes('शब्द निर्माण')) return 'hi-m6-vocab';
  if (hay.includes('hi-m6-l2') || hay.includes('formal hindi sentences')) return 'hi-m6-sentences';
  if (hay.includes('hi-numbers-symbols') || hay.includes('विराम चिह्न')) return 'hi-numbers';
  return null;
}

function detectDrillKey(title: string, basePrompt: string): string | null {
  // Prefer the specific lesson/module portion after "-" or "—" so phase titles don't shadow lesson names
  const parts = title.split(/\s[—-]\s/);
  const specific = parts.length > 1 ? parts.slice(1).join(' ') : title;
  const hay = `${specific} ${basePrompt}`.toLowerCase();
  if (hay.includes('index fingers') || hay.includes('fff jjj')) return 'home-fj';
  if (hay.includes('middle fingers') || hay.includes('ddd kkk')) return 'home-dk';
  if (hay.includes('ring fingers') || hay.includes('sss lll')) return 'home-sl';
  if (hay.includes('pinky fingers') || hay.includes('aaa ;;;')) return 'home-a-semi';
  if (hay.includes('left hand home row') || hay.includes('asdf fdsa')) return 'home-left';
  if (hay.includes('right hand home row') || hay.includes('jkl; ;lkj')) return 'home-right';
  if (hay.includes('home row') || hay.includes('key lab') || hay.includes('blind keys')) return 'home-full';
  if (hay.includes('top row core')) return 'top-core';
  if (hay.includes('combined home, top') || hay.includes('combined top')) return 'combined-rows';
  if (hay.includes('top row')) return 'top-row';
  if (hay.includes('bottom row core')) return 'bottom-core';
  if (hay.includes('bottom row')) return 'bottom-row';
  if (hay.includes('shift') || hay.includes('capital')) return 'shift-caps';
  if (hay.includes('everyday phrases')) return 'phrases';
  if (hay.includes('letter pairs') || hay.includes('bigram')) return 'bigrams';
  if (hay.includes('common words') || hay.includes('word builder')) return 'common-words';
  if (hay.includes('number') || hay.includes('symbol') || hay.includes('dates')) return 'numbers-symbols';
  return null;
}

// Deterministic string hash so every distinct lesson starts with a different article order.
function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Generates varied, non-repeating session text sized for ~90 WPM (450 chars/min)
 * so learners never hit a repetitive single-sentence loop even on 30–60 minute runs.
 */
export function buildVariedSessionText(params: {
  title: string;
  basePrompt: string;
  lang: 'en' | 'hi';
  totalSeconds: number;
  seed?: number;
  lessonKey?: string;
  layout?: HindiLayoutId;
}): { text: string; articleTitles: string[] } {
  const targetChars = Math.max(400, Math.round((params.totalSeconds / 60) * 450));
  const combinedSeed = (hashString(params.title) ^ (params.seed ?? 0)) >>> 0;
  const rand = mulberry32(combinedSeed);

  if (params.lang === 'hi') {
    const hiDrillKey = detectHindiDrillKey(params.lessonKey ?? '', params.title, params.layout);
    if (hiDrillKey && HINDI_DRILL_BANKS[hiDrillKey]) {
      const bank = HINDI_DRILL_BANKS[hiDrillKey];
      const parts: string[] = [];
      let len = 0;
      while (len < targetChars) {
        const batch = shuffle(bank, rand);
        for (const item of batch) {
          parts.push(item);
          len += item.length + 1;
          if (len >= targetChars) break;
        }
      }
      return { text: parts.join(' '), articleTitles: [params.title] };
    }

    const ordered = shuffle(HINDI_ARTICLES, rand);
    const parts: string[] = [];
    const usedTitles: string[] = [];
    let len = 0;

    let round = 0;
    while (len < targetChars) {
      const pool = round === 0 ? ordered : shuffle(HINDI_ARTICLES, rand);
      for (const art of pool) {
        if (round === 0) usedTitles.push(art.title);
        for (const p of art.paragraphs) {
          parts.push(p);
          len += p.length + 2;
          if (len >= targetChars) break;
        }
        if (len >= targetChars) break;
      }
      round++;
    }
    return { text: parts.join(' '), articleTitles: usedTitles };
  }

  // English drills (varied word/line generation so keys stay targeted without boring repetition)
  const drillKey = detectDrillKey(params.title, params.basePrompt);
  if (drillKey && DRILL_BANKS[drillKey]) {
    const bank = DRILL_BANKS[drillKey];
    const parts: string[] = [];
    let len = 0;
    while (len < targetChars) {
      const batch = shuffle(bank, rand);
      for (const item of batch) {
        parts.push(item);
        len += item.length + 1;
        if (len >= targetChars) break;
      }
    }
    return { text: parts.join(' '), articleTitles: [params.title] };
  }

  // English prose / mock / stamina / rhythm sessions: start directly with full
  // multi-paragraph articles (never prepend short instruction/meta sentences).
  const ordered = shuffle(ENGLISH_ARTICLES, rand);
  const parts: string[] = [];
  const usedTitles: string[] = [];
  let len = 0;

  let round = 0;
  while (len < targetChars) {
    const pool = round === 0 ? ordered : shuffle(ENGLISH_ARTICLES, rand);
    for (const art of pool) {
      if (round === 0) usedTitles.push(art.title);
      for (const p of art.paragraphs) {
        parts.push(p);
        len += p.length + 1;
        if (len >= targetChars) break;
      }
      if (len >= targetChars) break;
    }
    round++;
  }

  return { text: parts.join(' '), articleTitles: usedTitles };
}
