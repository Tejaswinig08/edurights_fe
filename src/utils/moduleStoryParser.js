/**
 * Parses real MongoDB module.content (or translated module content) into
 * structured story chapters while preserving 100% of legal accuracy.
 */

const RIGHT_HEADER_PATTERNS = [
  /^RIGHT TO\b/,
  /^RIGHTS OF\b/,
  /–\s*RIGHT TO\b/,
  /–\s*RIGHTS OF\b/,
  /–\s*(FAMILY & INCLUSION|FREEDOM OF EXPRESSION|PLAY & PRIVACY)/,
  /^DERECHO\b/,
  /^DERECHOS\b/,
  /हक्क\s*–/,
  /अधिकार\s*–/,
];

const STORY_HEADER_RE = /^(Story:|कथा:|कहानी:|गोष्ट:|Historia:)/i;
const WHAT_IS_RE = /^(What is this right\?|यह अधिकार क्या है\?|हा हक्क काय आहे\?|¿Qué es este derecho\?)/i;
const SOLUTION_RE = /^(What is the solution\?|समाधान क्या है\?|उपाय काय आहे\?|¿Cuál es la solución\?)/i;
const LESSON_RE = /^(Lesson Learnt|सीखा गया पाठ|शिकलेला धडा|Lección aprendida)/i;
const LAW_RE = /^(Important Laws?|Legal and|Government Support|Constitutional Support|International and|Legal Support|महत्वपूर्ण कानून|कानूनी|सरकारी सहायता|संवैधानिक सहायता|अंतर्राष्ट्रीय|शासकीय पाठबळ|महत्त्वाचे कायदे|Apoyo Legal|Leyes Importantes|Marco Legal)/i;

const stripEmojis = (str) =>
  typeof str === "string"
    ? str
        .replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]|\uFE0E|\uFE0F/gu, "")
        .replace(/\s{2,}/g, " ")
        .trim()
    : "";

export function parseModuleContentToChapters(rawContent = "", options = {}) {
  if (!rawContent || typeof rawContent !== "string") return [];

  const defaultTitle = options.defaultTitle || "Children's Rights Mission";
  const defaultLawsTitle = options.defaultLawsTitle || "Important Laws & Support";

  const lines = rawContent.split("\n").map((l) => stripEmojis(l));
  const chapters = [];
  let currentChapter = null;
  let activeSection = "intro";

  const ensureChapter = (title = defaultTitle) => {
    if (!currentChapter) {
      currentChapter = {
        title,
        whatIsIt: [],
        storyTitle: "",
        storyBody: [],
        solutions: [],
        lesson: [],
        lawsTitle: defaultLawsTitle,
        laws: [],
      };
      chapters.push(currentChapter);
    }
  };

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (RIGHT_HEADER_PATTERNS.some((re) => re.test(trimmed))) {
      currentChapter = {
        title: trimmed,
        whatIsIt: [],
        storyTitle: "",
        storyBody: [],
        solutions: [],
        lesson: [],
        lawsTitle: defaultLawsTitle,
        laws: [],
      };
      chapters.push(currentChapter);
      activeSection = "whatIsIt";
      continue;
    }

    ensureChapter();

    if (WHAT_IS_RE.test(trimmed)) {
      activeSection = "whatIsIt";
      continue;
    }
    if (STORY_HEADER_RE.test(trimmed)) {
      currentChapter.storyTitle = trimmed;
      activeSection = "story";
      continue;
    }
    if (SOLUTION_RE.test(trimmed)) {
      activeSection = "solutions";
      continue;
    }
    if (LESSON_RE.test(trimmed)) {
      activeSection = "lesson";
      continue;
    }
    if (LAW_RE.test(trimmed)) {
      currentChapter.lawsTitle = trimmed;
      activeSection = "laws";
      continue;
    }

    const isBullet = /^[•\-–]/.test(trimmed);
    const cleanBullet = isBullet ? trimmed.replace(/^[•\-–]\s*/, "").trim() : trimmed;

    if (activeSection === "whatIsIt" || activeSection === "intro") {
      currentChapter.whatIsIt.push(cleanBullet);
    } else if (activeSection === "story") {
      currentChapter.storyBody.push(cleanBullet);
    } else if (activeSection === "solutions") {
      currentChapter.solutions.push(cleanBullet);
    } else if (activeSection === "lesson") {
      currentChapter.lesson.push(cleanBullet);
    } else if (activeSection === "laws") {
      currentChapter.laws.push(cleanBullet);
    }
  }

  return chapters;
}
