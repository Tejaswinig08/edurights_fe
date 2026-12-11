/**
 * Character Voice Identity Profiles for EduRights Animated Story Episodes
 * Matches distinct OS/browser SpeechSynthesisVoice instances by gender, locale,
 * preferred voice names, and slot distribution, plus natural pitch & speaking rate.
 */

export const CHARACTER_VOICES = {
  tara: {
    id: "tara",
    voiceLabel: "Friendly & Energetic Explorer",
    gender: "female",
    voiceSlot: 0,
    preferredNames: ["aria", "jenny", "neerja", "google uk english female", "samantha", "zira"],
    pitch: 1.1,
    rate: 1.01,
    introChime: null,
  },
  pip: {
    id: "pip",
    voiceLabel: "Playful Star-Fox Sidekick",
    gender: "female",
    voiceSlot: 1,
    preferredNames: ["ana", "michelle", "natasha", "hazel", "tessa", "karen"],
    pitch: 1.4,
    rate: 1.1,
    introChime: null,
  },
  vidya: {
    id: "vidya",
    voiceLabel: "Calm & Wise Owl Scholar",
    gender: "female",
    voiceSlot: 2,
    preferredNames: ["sonia", "libby", "catherine", "heera", "victoria", "moira"],
    pitch: 0.88,
    rate: 0.89,
    introChime: null,
  },
  gloop: {
    id: "gloop",
    voiceLabel: "Mischievous Puzzle Guardian",
    gender: "male",
    voiceSlot: 0,
    preferredNames: ["mark", "george", "ravi", "google uk english male", "daniel", "fred"],
    pitch: 1.24,
    rate: 1.07,
    introChime: null,
  },
  aarav: {
    id: "aarav",
    voiceLabel: "Sincere Young Adventurer",
    gender: "male",
    voiceSlot: 1,
    preferredNames: ["christopher", "ryan", "prabhat", "steffan", "david", "alex"],
    pitch: 1.12,
    rate: 0.99,
    introChime: null,
  },
  kabir: {
    id: "kabir",
    voiceLabel: "Curious Thoughtful Student",
    gender: "male",
    voiceSlot: 2,
    preferredNames: ["guy", "eric", "madhur", "andrew", "oliver", "tom"],
    pitch: 0.98,
    rate: 0.95,
    introChime: null,
  },
  meera: {
    id: "meera",
    voiceLabel: "Bright Island Friend",
    gender: "female",
    voiceSlot: 3,
    preferredNames: ["emma", "swara", "eva", "fiona", "veena", "serena"],
    pitch: 1.18,
    rate: 1.03,
    introChime: null,
  },
  riya: {
    id: "riya",
    voiceLabel: "Spirited Sports Star",
    gender: "female",
    voiceSlot: 4,
    preferredNames: ["clara", "ava", "michelle", "kate", "google us english"],
    pitch: 1.15,
    rate: 1.06,
    introChime: null,
  },
  arjun: {
    id: "arjun",
    voiceLabel: "Confident Class Speaker",
    gender: "male",
    voiceSlot: 3,
    preferredNames: ["liam", "brian", "mitchell", "thomas", "hemant", "rishi"],
    pitch: 1.02,
    rate: 0.97,
    introChime: null,
  },
  neha: {
    id: "neha",
    voiceLabel: "Gentle Science Explorer",
    gender: "female",
    voiceSlot: 5,
    preferredNames: ["maisie", "claire", "kalpana", "leah", "martha"],
    pitch: 1.05,
    rate: 0.96,
    introChime: null,
  },
  sara: {
    id: "sara",
    voiceLabel: "Warm Village Friend",
    gender: "female",
    voiceSlot: 6,
    preferredNames: ["sara", "emily", "robyn", "allison", "nora"],
    pitch: 1.13,
    rate: 0.98,
    introChime: null,
  },
  aanya: {
    id: "aanya",
    voiceLabel: "Sharp Digital Detective",
    gender: "female",
    voiceSlot: 7,
    preferredNames: ["jenny", "elena", "molly", "chloe", "zira"],
    pitch: 1.07,
    rate: 1.04,
    introChime: null,
  },
  teacher: {
    id: "teacher",
    voiceLabel: "Warm Caring Teacher",
    gender: "female",
    voiceSlot: 8,
    preferredNames: ["libby", "susan", "victoria", "heera", "hazel", "karen"],
    pitch: 0.94,
    rate: 0.91,
    introChime: null,
  },
};

const FEMALE_HINTS = /female|zira|aria|jenny|hazel|sonia|libby|natasha|neerja|heera|kalpana|swara|aarohi|lekha|samantha|karen|victoria|tessa|fiona|veena|clara|emma|ava|ana|michelle|eva|sara|emily|martha|woman|girl/i;
const MALE_HINTS = /\bmale\b|david|mark|guy|george|ryan|ravi|prabhat|madhur|hemant|manohar|daniel|alex|fred|christopher|eric|andrew|steffan|brian|liam|mitchell|thomas|rishi|oliver|man|boy/i;

export const LOCALE_BY_LANG = {
  en: "en-IN",
  hi: "hi-IN",
  mr: "mr-IN",
  es: "es-ES",
};

const LOCALE_VOICE_HINTS = {
  en: ["neerja", "ravi", "aria", "jenny", "zira", "david", "samantha", "daniel"],
  hi: ["google हिन्दी", "google hindi", "swara", "madhur", "hemant", "kalpana", "lekha", "neerja", "heera", "ravi"],
  mr: ["google मराठी", "google marathi", "aarohi", "manohar", "marathi"],
  es: ["google español", "google spanish", "helena", "laura", "pablo", "elena", "monica", "jorge", "paulina", "diego"],
};

const normalizeLangTag = (val = "") => String(val || "").trim().toLowerCase().replace(/_/g, "-");

/**
 * Selects a distinct SpeechSynthesisVoice matching ONLY the requested UI language.
 * Never silently falls back to English (or Hindi for Marathi) when a language voice is unavailable.
 */
export function selectVoiceForCharacter(characterId = "tara", lang = "en", allVoices = []) {
  const profile = CHARACTER_VOICES[characterId] || CHARACTER_VOICES.tara;
  const targetPrefix = LOCALE_BY_LANG[lang] ? lang : "en";
  const targetLocale = LOCALE_BY_LANG[targetPrefix];

  if (!Array.isArray(allVoices) || allVoices.length === 0) {
    return {
      voice: null,
      profile,
      available: false,
      reason: "no_voices_loaded",
      targetLocale,
    };
  }

  const langMatches = allVoices.filter((v) => {
    const tag = normalizeLangTag(v?.lang);
    return tag === targetPrefix || tag.startsWith(`${targetPrefix}-`);
  });

  if (langMatches.length === 0) {
    return {
      voice: null,
      profile,
      available: false,
      reason: "voice_unavailable_for_language",
      targetLocale,
    };
  }

  // 1. Partition by gender hints so male and female story roles get genuinely different voices when available
  const genderFiltered = langMatches.filter((v) => {
    const n = v.name || "";
    if (profile.gender === "male") {
      return MALE_HINTS.test(n) && !/female/i.test(n);
    }
    return FEMALE_HINTS.test(n) || !MALE_HINTS.test(n);
  });

  const preferredGenderPool = genderFiltered.length > 0 ? genderFiltered : langMatches;

  // 2. Try explicit character preferred voice name match within same-language pool
  for (const nameHint of profile.preferredNames) {
    const matched = preferredGenderPool.find((v) => (v.name || "").toLowerCase().includes(nameHint));
    if (matched) {
      return {
        voice: matched,
        profile,
        available: true,
        reason: "ok",
        targetLocale: matched.lang || targetLocale,
      };
    }
  }

  // 3. Try locale-specific preferred voices (especially Hindi/Marathi/Spanish OS or Chrome/Edge voices)
  const localeHints = LOCALE_VOICE_HINTS[targetPrefix] || [];
  if (langMatches.length > 1 && profile.voiceSlot < langMatches.length) {
    // Preserve distinct slot cycling across multiple installed voices before picking the same top hint
    const picked = preferredGenderPool[profile.voiceSlot % preferredGenderPool.length] || preferredGenderPool[0];
    if (picked) {
      return {
        voice: picked,
        profile,
        available: true,
        reason: "ok",
        targetLocale: picked.lang || targetLocale,
      };
    }
  }

  for (const hint of localeHints) {
    const matched = preferredGenderPool.find((v) => (v.name || "").toLowerCase().includes(hint));
    if (matched) {
      return {
        voice: matched,
        profile,
        available: true,
        reason: "ok",
        targetLocale: matched.lang || targetLocale,
      };
    }
  }

  const picked = preferredGenderPool[profile.voiceSlot % preferredGenderPool.length] || preferredGenderPool[0];

  return {
    voice: picked || null,
    profile,
    available: Boolean(picked),
    reason: picked ? "ok" : "voice_unavailable_for_language",
    targetLocale: picked?.lang || targetLocale,
  };
}

export function hasVoiceForLanguage(lang = "en", allVoices = []) {
  return selectVoiceForCharacter("tara", lang, allVoices).available;
}

const LANG_NAME_KEY = {
  en: "langNameEn",
  hi: "langNameHi",
  mr: "langNameMr",
  es: "langNameEs",
};

export function formatVoiceUnavailableMessage(t, lang = "en", targetLocale) {
  const locale = targetLocale || LOCALE_BY_LANG[lang] || "en-US";
  const langKey = LANG_NAME_KEY[lang] || "langNameEn";
  const langName = typeof t === "function" ? t(langKey) : lang;
  const template =
    typeof t === "function"
      ? t("voiceUnavailableMsg")
      : `No ${langName} (${locale}) voice is installed on this browser or device. Written text stays in ${langName}, and other languages are not used as fallback.`;
  return String(template)
    .replace(/\{language\}/g, langName)
    .replace(/\{locale\}/g, locale);
}
