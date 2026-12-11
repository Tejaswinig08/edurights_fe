/**
 * Realm Configuration mapping real MongoDB module slugs to the
 * 6 interactive EduRights Adventure World locations, scenes,
 * discovery hotspots, decision scenarios, and mini-games.
 */

export const REALM_CONFIGS = {
  "my-safety-and-identity": {
    realmId: "safety-forest",
    biome: "safety-forest",
    realmName: {
      en: "Safety Forest",
      hi: "सुरक्षा वन",
      mr: "सुरक्षा अरण्य",
      es: "Bosque de la Seguridad",
    },
    tagline: {
      en: "Guard the woodland lanterns and protect every child's identity!",
      hi: "जंगल के लालटेन की रक्षा करें और हर बच्चे की पहचान सुरक्षित रखें!",
      mr: "अरण्यातील दिव्यांचे रक्षण करा आणि प्रत्येक मुलाची ओळख जपा!",
      es: "¡Protege los faroles del bosque y la identidad de cada niño!",
    },
    mapPos: { x: 16, y: 66 },
    accent: "#15803D",
    guideCharacter: "tara",
    hotspots: [
      {
        id: "watchtower",
        label: "Ranger Watchtower",
        x: 24,
        y: 38,
        clue: "Every child has the right to grow up free from violence, abuse, trafficking, and harmful labour (POCSO Act 2012 & Child Labour Act 1986).",
      },
      {
        id: "scroll-tree",
        label: "Birth Register Scroll",
        x: 68,
        y: 34,
        clue: "Under the Registration of Births and Deaths Act 1969, official birth registration gives every child a recognized name and legal identity.",
      },
      {
        id: "lantern-post",
        label: "Trusted Adult Beacon",
        x: 48,
        y: 66,
        clue: "If you or another child feels unsafe, move to a safe place and tell a trusted adult—never blame the child or face danger alone.",
      },
    ],
    miniGame: {
      type: "match",
      title: "Match the Shield to the Legal Protection!",
      instruction: "Tap a situation card, then tap the matching legal right or law.",
      pairs: [
        { id: "p1", left: "A child forced into hazardous factory work", right: "Child Labour Prohibition Act, 1986" },
        { id: "p2", left: "Recording a newborn baby's official name & birth date", right: "Registration of Births & Deaths Act, 1969" },
        { id: "p3", left: "Protecting children from abuse and harassment", right: "POCSO Act, 2012" },
      ],
    },
  },

  "my-life-and-wellbeing": {
    realmId: "health-island",
    biome: "health-island",
    realmName: {
      en: "Health & Care Island",
      hi: "स्वास्थ्य और देखभाल द्वीप",
      mr: "आरोग्य आणि काळजी बेट",
      es: "Isla de la Salud y Cuidado",
    },
    tagline: {
      en: "Sail to the crystal spring for clean water, nutrition, and healing!",
      hi: "स्वच्छ पानी, पोषण और स्वास्थ्य के क्रिस्टल झरने की यात्रा करें!",
      mr: "स्वच्छ पाणी, पोषण आणि आरोग्याच्या बेटावर प्रवास करा!",
      es: "¡Navega hacia la isla del agua limpia, nutrición y bienestar!",
    },
    mapPos: { x: 32, y: 34 },
    accent: "#0284C7",
    guideCharacter: "tara",
    hotspots: [
      {
        id: "lighthouse",
        label: "Care Lighthouse",
        x: 26,
        y: 34,
        clue: "Article 21 of the Constitution protects life, and initiatives like the National Health Mission & Ayushman Bharat support medical care for children.",
      },
      {
        id: "orchard",
        label: "Rainbow Fruit Orchard",
        x: 72,
        y: 42,
        clue: "PM POSHAN & the National Food Security Act 2013 support nutritious school meals—fruits, grains, vegetables, and milk fuel growth!",
      },
      {
        id: "spring",
        label: "Pure Water Spring",
        x: 48,
        y: 68,
        clue: "Clean drinking water and hygienic toilets (Jal Jeevan & Swachh Bharat Missions) prevent disease and keep schools healthy.",
      },
    ],
    miniGame: {
      type: "sort",
      title: "Pack the Healthy Explorer Kit!",
      instruction: "Select all items that support a child's Right to Health, Food & Clean Water.",
      items: [
        { id: "s1", label: "Fresh Fruits & Balanced Meal", good: true },
        { id: "s2", label: "Safe Filtered Drinking Water", good: true },
        { id: "s3", label: "Skipping Doctors When Feverish", good: false },
        { id: "s4", label: "Washing Hands Before Eating", good: true },
        { id: "s5", label: "Only Packaged Chips Every Day", good: false },
      ],
    },
  },

  "my-learning-and-growth": {
    realmId: "education-kingdom",
    biome: "education-kingdom",
    realmName: {
      en: "Education Kingdom",
      hi: "शिक्षा साम्राज्य",
      mr: "शिक्षण राज्य",
      es: "Reino de la Educación",
    },
    tagline: {
      en: "Unlock the Golden Academy gates where every child learns and grows!",
      hi: "सुनहरे अकादमी के द्वार खोलें जहाँ हर बच्चा सीखता और बढ़ता है!",
      mr: "सोनेरी विद्यालयाचे दरवाजे उघडा जिथे प्रत्येक मूल शिकते!",
      es: "¡Abre las puertas de la Academia donde cada niño aprende y crece!",
    },
    mapPos: { x: 50, y: 64 },
    accent: "#4F46E5",
    guideCharacter: "vidya",
    hotspots: [
      {
        id: "academy-gate",
        label: "RTE Golden Gate",
        x: 24,
        y: 44,
        clue: "Under the Right to Education (RTE) Act 2009, every child aged 6 to 14 has the right to free and compulsory education!",
      },
      {
        id: "art-studio",
        label: "Creativity Courtyard",
        x: 68,
        y: 36,
        clue: "Right to Development & NEP 2020 recognize that learning includes drawing, science, sports, problem-solving, and emotional growth!",
      },
      {
        id: "owl-desk",
        label: "Vidya's Wisdom Desk",
        x: 48,
        y: 68,
        clue: "Ask questions in class, seek help from teachers when stuck, and support friends so everyone feels welcome at school.",
      },
    ],
    miniGame: {
      type: "match",
      title: "Unlock the Kingdom Pillars!",
      instruction: "Pair each learning idea with how it helps children grow.",
      pairs: [
        { id: "e1", left: "Free schooling for children aged 6–14", right: "RTE Act, 2009" },
        { id: "e2", left: "Early childhood care & nutrition support", right: "ICDS Programme" },
        { id: "e3", left: "Drawing, sports, science & teamwork", right: "Holistic Development (NEP 2020)" },
      ],
    },
  },

  "my-voice-and-freedom": {
    realmId: "voice-city",
    biome: "voice-city",
    realmName: {
      en: "Children's Voice City",
      hi: "बाल आवाज नगर",
      mr: "मुलांचा आवाज शहर",
      es: "Ciudad de la Voz Infantil",
    },
    tagline: {
      en: "Step onto the Echo Plaza stage and let every respectful voice be heard!",
      hi: "इको प्लाजा के मंच पर आएं और हर सम्मानजनक आवाज सुनें!",
      mr: "इको प्लाझाच्या मंचावर या आणि प्रत्येक आदरणीय आवाज ऐका!",
      es: "¡Sube al escenario y haz que cada voz respetuosa sea escuchada!",
    },
    mapPos: { x: 64, y: 30 },
    accent: "#EA580C",
    guideCharacter: "tara",
    hotspots: [
      {
        id: "echo-stage",
        label: "Echo Stage",
        x: 28,
        y: 36,
        clue: "UNCRC Article 12 affirms children's right to express their views in decisions affecting them—and to have those views taken seriously!",
      },
      {
        id: "radio-tower",
        label: "Respectful Broadcast Tower",
        x: 70,
        y: 34,
        clue: "Article 19(1)(a) protects freedom of expression, paired with responsibility: never use words to bully, threaten, or harm others.",
      },
      {
        id: "club-board",
        label: "School Club Ballot Box",
        x: 50,
        y: 68,
        clue: "Participation means everyone listens respectfully, shares ideas, and works together—even when friends prefer different topics!",
      },
    ],
    miniGame: {
      type: "order",
      title: "Build the Respectful Town Hall!",
      instruction: "Put the 4 steps of fair group decision-making in order from 1 to 4.",
      steps: [
        "Listen quietly while others share their ideas",
        "Express your own thoughts clearly and kindly",
        "Consider everyone's suggestions without teasing",
        "Agree on a fair group plan together",
      ],
    },
  },

  "my-family-equality-and-inclusion": {
    realmId: "equality-village",
    biome: "equality-village",
    realmName: {
      en: "Equality Village",
      hi: "समानता ग्राम",
      mr: "समानता गाव",
      es: "Aldea de la Igualdad",
    },
    tagline: {
      en: "Cross the Unity Bridge where every child belongs and shines equally!",
      hi: "एकता पुल पार करें जहाँ हर बच्चे को समान सम्मान और अवसर मिलते हैं!",
      mr: "एकता पूल पार करा जिथे प्रत्येक मुलाला समान संधी मिळते!",
      es: "¡Cruza el Puente de la Unidad donde cada niño pertenece por igual!",
    },
    mapPos: { x: 80, y: 58 },
    accent: "#0D9488",
    guideCharacter: "vidya",
    hotspots: [
      {
        id: "family-hearth",
        label: "Safe Care Cottage",
        x: 24,
        y: 42,
        clue: "Every child deserves safe, loving care. The Juvenile Justice Act 2015 supports protection and care when a child cannot stay safely at home.",
      },
      {
        id: "scales-plaza",
        label: "Golden Scales Plaza",
        x: 52,
        y: 34,
        clue: "Articles 14 & 15 of the Constitution guarantee equality before the law and prohibit unfair discrimination.",
      },
      {
        id: "ramp-bridge",
        label: "Accessible Unity Ramp",
        x: 72,
        y: 66,
        clue: "The Rights of Persons with Disabilities Act 2016 ensures accessible schools, learning tools, and equal play for children with disabilities.",
      },
    ],
    miniGame: {
      type: "match",
      title: "Balance the Golden Scales of Equality!",
      instruction: "Connect each equality right to its constitutional or legal pillar.",
      pairs: [
        { id: "eq1", left: "Equal protection for every child before the law", right: "Article 14 & Article 15" },
        { id: "eq2", left: "Accessible classrooms & equal sports opportunities", right: "RPwD Act, 2016" },
        { id: "eq3", left: "Safe care system when family care isn't safe", right: "Juvenile Justice Act, 2015" },
      ],
    },
  },

  "my-play-and-privacy": {
    realmId: "play-mountains",
    biome: "play-mountains",
    realmName: {
      en: "Play & Privacy Peaks",
      hi: "खेल और निजता शिखर",
      mr: "खेळ आणि गोपनीयता शिखर",
      es: "Cumbres del Juego y Privacidad",
    },
    tagline: {
      en: "Fly kites in the meadow and guard your secret passwords in the Crystal Vault!",
      hi: "मैदान में पतंग उड़ाएं और क्रिस्टल तिजोरी में अपने पासवर्ड सुरक्षित रखें!",
      mr: "मैदानात पतंग उडवा आणि तुमचे पासवर्ड सुरक्षित ठेवा!",
      es: "¡Vuela cometas y protege tus contraseñas en la Bóveda de Cristal!",
    },
    mapPos: { x: 88, y: 24 },
    accent: "#6366F1",
    guideCharacter: "gloop",
    hotspots: [
      {
        id: "kite-meadow",
        label: "Kite Meadow",
        x: 24,
        y: 44,
        clue: "UNCRC Article 31 recognizes every child's right to rest, leisure, sports, creativity, and joyful play!",
      },
      {
        id: "crystal-vault",
        label: "Crystal Password Vault",
        x: 68,
        y: 36,
        clue: "India's Digital Personal Data Protection Act 2023 safeguards children's personal data—never share passwords, addresses, or live locations online.",
      },
      {
        id: "alert-bell",
        label: "Adult Guardian Bell",
        x: 48,
        y: 68,
        clue: "If a stranger online asks for secrets, photos, or your address—stop, block, and tell a trusted parent or teacher immediately!",
      },
    ],
    miniGame: {
      type: "sort",
      title: "Guard the Crystal Privacy Vault!",
      instruction: "Choose ONLY the safe habits that protect your Right to Play & Privacy.",
      items: [
        { id: "pp1", label: "Keep passwords secret from strangers", good: true },
        { id: "pp2", label: "Balance study with outdoor sports & rest", good: true },
        { id: "pp3", label: "Post home address & live location publicly", good: false },
        { id: "pp4", label: "Tell a parent about suspicious online messages", good: true },
        { id: "pp5", label: "Skip sleep and play forever without rest", good: false },
      ],
    },
  },
};

const FALLBACK_BIOMES = [
  "safety-forest",
  "health-island",
  "education-kingdom",
  "voice-city",
  "equality-village",
  "privacy-peaks",
  "glamour-galaxy",
];

const FALLBACK_ACCENTS = [
  "#15803D",
  "#0284C7",
  "#B45309",
  "#DC2626",
  "#D97706",
  "#6D28D9",
  "#9333EA",
];

export function getRealmForModule(mod, index = 0) {
  if (mod?.slug && REALM_CONFIGS[mod.slug]) {
    return REALM_CONFIGS[mod.slug];
  }
  const fallbackCoords = [
    { x: 16, y: 66 },
    { x: 32, y: 34 },
    { x: 50, y: 64 },
    { x: 64, y: 30 },
    { x: 80, y: 58 },
    { x: 88, y: 24 },
  ];
  const pos = fallbackCoords[index % fallbackCoords.length];
  return {
    realmId: `realm-${mod?.slug || index}`,
    biome: FALLBACK_BIOMES[index % FALLBACK_BIOMES.length],
    realmName: { en: mod?.title || "Adventure Realm" },
    tagline: { en: mod?.description || "Explore this new legal rights quest!" },
    mapPos: pos,
    accent: FALLBACK_ACCENTS[index % FALLBACK_ACCENTS.length],
    guideCharacter: "tara",
    hotspots: [
      { id: "h1", label: "Wisdom Scroll", x: 30, y: 40, clue: mod?.description || "Discover your legal rights inside this realm!" },
      { id: "h2", label: "Explorer Beacon", x: 68, y: 46, clue: "Ask questions, help others, and remember you can always speak with a trusted adult." },
    ],
    miniGame: {
      type: "sort",
      title: "Explorer's Rights Check!",
      instruction: "Select all actions that respect children's rights.",
      items: [
        { id: "f1", label: "Include everyone fairly", good: true },
        { id: "f2", label: "Ask a trusted adult for help", good: true },
        { id: "f3", label: "Ignore someone who needs help", good: false },
      ],
    },
  };
}

/**
 * Computes collision-free world-map pin positions and SVG container height
 * for any number of modules (6, 7, 8, or N future modules).
 * Preserves the classic curated 6-node wave when <= 6 non-colliding modules exist;
 * switches to a winding multi-row serpentine trail when 7+ modules or collisions occur.
 */
export function layoutRealmsForModules(modules = []) {
  const list = Array.isArray(modules) ? modules : [];
  if (list.length === 0) {
    return { items: [], mapHeight: 540 };
  }

  const baseItems = list.map((mod, idx) => ({
    mod,
    realm: getRealmForModule(mod, idx),
  }));

  let hasCollision = false;
  for (let i = 0; i < baseItems.length && !hasCollision; i++) {
    for (let j = i + 1; j < baseItems.length; j++) {
      const a = baseItems[i].realm.mapPos;
      const b = baseItems[j].realm.mapPos;
      const dist = Math.hypot((a.x || 0) - (b.x || 0), (a.y || 0) - (b.y || 0));
      if (dist < 14) {
        hasCollision = true;
        break;
      }
    }
  }

  if (baseItems.length <= 6 && !hasCollision) {
    return { items: baseItems, mapHeight: 540 };
  }

  const cols = 3;
  const rows = Math.ceil(baseItems.length / cols);
  const mapHeight = Math.max(540, 150 + rows * 200);
  const xCols = [17, 50, 83];

  const items = baseItems.map((entry, idx) => {
    const row = Math.floor(idx / cols);
    const colInRow = idx % cols;
    const isReverseRow = row % 2 === 1;
    const colPos = isReverseRow ? cols - 1 - colInRow : colInRow;
    const x = xCols[colPos];
    const waveOffset = colPos === 1 ? -32 : 24;
    const yPx = 115 + row * 195 + waveOffset;
    const y = Number(((yPx / mapHeight) * 100).toFixed(2));

    return {
      mod: entry.mod,
      realm: {
        ...entry.realm,
        mapPos: { x, y },
      },
    };
  });

  return { items, mapHeight };
}
