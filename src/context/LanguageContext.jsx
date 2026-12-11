import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { translations } from "../translations/translations";
import {
  hindiModuleContent,
  hindiQuizzes,
  hindiArticles,
  marathiModuleContent,
  marathiQuizzes,
  marathiArticles,
  spanishModuleContent,
  spanishQuizzes,
  spanishArticles
} from "../translations/contentTranslations";
import api, { getStoredAccessToken } from "../api/axios";
import { useAuth } from "./AuthContext";

const SUPPORTED_LANGS = new Set(["en", "hi", "mr", "es"]);

const LanguageContext = createContext();

const toHindiDigits = (val) => {
  if (val === null || val === undefined) return "";
  const devanagariDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  return String(val).replace(/[0-9]/g, (w) => devanagariDigits[+w]);
};

export const LanguageProvider = ({ children }) => {
  const { user, updateUser } = useAuth() || {};
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem("edurights-language");
    return SUPPORTED_LANGS.has(saved) ? saved : "en";
  });

  const lastUserIdRef = useRef(null);
  const manualChangeInSessionRef = useRef(false);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Sync user.preferredLanguage when logging into a user session (without overriding explicit in-session choice)
  useEffect(() => {
    const uid = user?.id || user?._id || null;
    if (!uid) {
      lastUserIdRef.current = null;
      manualChangeInSessionRef.current = false;
      return;
    }

    const isNewUserSession = lastUserIdRef.current !== uid;
    lastUserIdRef.current = uid;

    if (
      isNewUserSession &&
      !manualChangeInSessionRef.current &&
      user?.preferredLanguage &&
      SUPPORTED_LANGS.has(user.preferredLanguage) &&
      user.preferredLanguage !== language
    ) {
      setLanguageState(user.preferredLanguage);
      localStorage.setItem("edurights-language", user.preferredLanguage);
      document.documentElement.lang = user.preferredLanguage;
    } else if (
      isNewUserSession &&
      manualChangeInSessionRef.current &&
      user?.preferredLanguage !== language
    ) {
      // User chose a language on Login/Signup before signing in -> persist it to their account
      const token = getStoredAccessToken();
      if (token) {
        api.put("/auth/language", { language }).catch(() => {});
      }
      if (updateUser) updateUser({ preferredLanguage: language });
    }
  }, [user, language, updateUser]);

  const setLanguage = useCallback(
    (lang) => {
      if (!SUPPORTED_LANGS.has(lang)) return;
      manualChangeInSessionRef.current = true;
      setLanguageState(lang);
      localStorage.setItem("edurights-language", lang);
      document.documentElement.lang = lang;

      if (user && updateUser) {
        updateUser({ preferredLanguage: lang });
      }
      const token = getStoredAccessToken();
      if (token) {
        api.put("/auth/language", { language: lang }).catch(() => {});
      }
    },
    [user, updateUser]
  );

  const formatNumber = (num) => {
    if (num === null || num === undefined) return "";
    if (language === "hi" || language === "mr") {
      return toHindiDigits(num);
    }
    return String(num);
  };

  const t = (key, params = {}) => {
    const langDict = translations[language] || translations["en"];
    let text = langDict[key] || translations["en"][key] || key;

    if (typeof text === "string" && params) {
      Object.keys(params).forEach((paramKey) => {
        let val = params[paramKey];
        if ((language === "hi" || language === "mr") && (typeof val === "number" || /^\d+$/.test(String(val)))) {
          val = toHindiDigits(val);
        }
        text = text.replace(new RegExp(`\\{${paramKey}\\}`, "g"), val);
      });
    }
    if (language === "hi" && typeof text === "string") {
      text = text.replace(/Module\s*(\d+)/gi, (m, p1) => `अनुभाग ${toHindiDigits(p1)}`);
      text = text.replace(/Section\s*(\d+)/gi, (m, p1) => `अनुभाग ${toHindiDigits(p1)}`);
    } else if (language === "mr" && typeof text === "string") {
      text = text.replace(/Module\s*(\d+)/gi, (m, p1) => `विभाग ${toHindiDigits(p1)}`);
      text = text.replace(/Section\s*(\d+)/gi, (m, p1) => `विभाग ${toHindiDigits(p1)}`);
    } else if (language === "es" && typeof text === "string") {
      text = text.replace(/Module\s*(\d+)/gi, (m, p1) => `Módulo ${p1}`);
      text = text.replace(/Section\s*(\d+)/gi, (m, p1) => `Sección ${p1}`);
    }
    return text;
  };

  const stripEmojis = (str) =>
    typeof str === "string"
      ? str
          .replace(/(?:[\p{Extended_Pictographic}\p{Emoji_Presentation}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]|\uFE0E|\uFE0F)/gu, "")
          .replace(/\s{2,}/g, " ")
          .trim()
      : str;

  const getModuleTitle = (mod) => {
    if (!mod) return "";
    const slug = mod.slug;
    let res = "";
    if (language === "hi") {
      if (slug && translations.hi.moduleTitles[slug]) {
        res = translations.hi.moduleTitles[slug];
      } else if (mod.translations?.hi?.title) {
        res = mod.translations.hi.title;
      } else if (typeof mod.title === "string") {
        res = mod.title
          .replace(/Module\s*(\d+)/gi, (m, p1) => `अनुभाग ${toHindiDigits(p1)}`)
          .replace(/Section\s*(\d+)/gi, (m, p1) => `अनुभाग ${toHindiDigits(p1)}`);
      }
    } else if (language === "mr") {
      if (slug && translations.mr.moduleTitles[slug]) {
        res = translations.mr.moduleTitles[slug];
      } else if (mod.translations?.mr?.title) {
        res = mod.translations.mr.title;
      } else if (typeof mod.title === "string") {
        res = mod.title
          .replace(/Module\s*(\d+)/gi, (m, p1) => `विभाग ${toHindiDigits(p1)}`)
          .replace(/Section\s*(\d+)/gi, (m, p1) => `विभाग ${toHindiDigits(p1)}`);
      }
    } else if (language === "es") {
      if (slug && translations.es?.moduleTitles?.[slug]) {
        res = translations.es.moduleTitles[slug];
      } else if (mod.translations?.es?.title) {
        res = mod.translations.es.title;
      } else if (typeof mod.title === "string") {
        res = mod.title
          .replace(/Module\s*(\d+)/gi, (m, p1) => `Módulo ${p1}`)
          .replace(/Section\s*(\d+)/gi, (m, p1) => `Sección ${p1}`);
      }
    } else {
      res = mod.title || "";
    }
    return stripEmojis(res || mod.title || "");
  };

  const getModuleDescription = (mod) => {
    if (!mod) return "";
    const slug = mod.slug;
    let res = "";
    if (language === "hi") {
      if (slug && translations.hi.moduleDescriptions[slug]) {
        res = translations.hi.moduleDescriptions[slug];
      } else if (mod.translations?.hi?.description) {
        res = mod.translations.hi.description;
      }
    } else if (language === "mr") {
      if (slug && translations.mr.moduleDescriptions[slug]) {
        res = translations.mr.moduleDescriptions[slug];
      } else if (mod.translations?.mr?.description) {
        res = mod.translations.mr.description;
      }
    } else if (language === "es") {
      if (slug && translations.es?.moduleDescriptions?.[slug]) {
        res = translations.es.moduleDescriptions[slug];
      } else if (mod.translations?.es?.description) {
        res = mod.translations.es.description;
      }
    } else {
      res = mod.description || "";
    }
    return stripEmojis(res || mod.description || "");
  };

  const getModuleContent = (mod) => {
    if (!mod) return "";
    const slug = mod.slug;
    if (language === "hi") {
      if (slug && hindiModuleContent[slug]) {
        return hindiModuleContent[slug];
      }
      if (mod.translations?.hi?.content) {
        return mod.translations.hi.content;
      }
    } else if (language === "mr") {
      if (slug && marathiModuleContent[slug]) {
        return marathiModuleContent[slug];
      }
      if (mod.translations?.mr?.content) {
        return mod.translations.mr.content;
      }
    } else if (language === "es") {
      if (slug && spanishModuleContent[slug]) {
        return spanishModuleContent[slug];
      }
      if (mod.translations?.es?.content) {
        return mod.translations.es.content;
      }
    }
    return mod.content || "";
  };

  const getBadgeName = (badgeOrName) => {
    if (!badgeOrName) return "";
    if (typeof badgeOrName === "object") {
      const tName = badgeOrName.translations?.[language]?.name;
      if (tName && typeof tName === "string" && tName.trim()) {
        return stripEmojis(tName);
      }
      if (language === "en" && badgeOrName.name) {
        return stripEmojis(badgeOrName.name);
      }
      const cleanObj = stripEmojis(badgeOrName.name || "");
      if (language === "hi" && translations.hi.badgeNames?.[cleanObj]) {
        return translations.hi.badgeNames[cleanObj];
      }
      if (language === "mr" && translations.mr.badgeNames?.[cleanObj]) {
        return translations.mr.badgeNames[cleanObj];
      }
      if (language === "es" && translations.es?.badgeNames?.[cleanObj]) {
        return translations.es.badgeNames[cleanObj];
      }
      return cleanObj;
    }
    const clean = stripEmojis(badgeOrName);
    if (language === "hi" && translations.hi.badgeNames?.[clean]) {
      return translations.hi.badgeNames[clean];
    }
    if (language === "mr" && translations.mr.badgeNames?.[clean]) {
      return translations.mr.badgeNames[clean];
    }
    if (language === "es" && translations.es?.badgeNames?.[clean]) {
      return translations.es.badgeNames[clean];
    }
    return clean;
  };

  const getBadgeDescription = (badgeOrDesc, fallbackDesc = "") => {
    if (!badgeOrDesc) return fallbackDesc || "";
    if (typeof badgeOrDesc === "object") {
      const tDesc = badgeOrDesc.translations?.[language]?.description;
      if (tDesc && typeof tDesc === "string" && tDesc.trim()) {
        return tDesc;
      }
      if (badgeOrDesc.description && typeof badgeOrDesc.description === "string" && badgeOrDesc.description.trim()) {
        return badgeOrDesc.description;
      }
      return fallbackDesc || "";
    }
    return String(badgeOrDesc);
  };

  const getLevelName = (level) => {
    const levelKeys = ["levelExplorer", "levelLearner", "levelChampion", "levelHero", "levelMaster"];
    const key = levelKeys[level - 1] || "levelMaster";
    return t(key);
  };

  const getQuizData = (slug, quizObj) => {
    if (!quizObj) return null;
    const qMap = language === "hi" ? hindiQuizzes : language === "mr" ? marathiQuizzes : language === "es" ? spanishQuizzes : null;
    if (qMap && slug && qMap[slug]) {
      const questions = qMap[slug];
      return {
        ...quizObj,
        questions: quizObj.questions.map((q, idx) => {
          const mq = questions[idx];
          if (!mq) return q;
          return {
            ...q,
            question: mq.question,
            options: mq.options,
            explanation: mq.explanation
          };
        })
      };
    }
    if (language !== "en" && quizObj.translations?.[language] && Array.isArray(quizObj.translations[language])) {
      const tQuestions = quizObj.translations[language];
      return {
        ...quizObj,
        questions: quizObj.questions.map((q, idx) => {
          const tq = tQuestions[idx];
          if (!tq) return q;
          return {
            ...q,
            question: tq.question || q.question,
            options: Array.isArray(tq.options) && tq.options.length ? tq.options : q.options,
            explanation: tq.explanation || q.explanation,
          };
        }),
      };
    }
    return quizObj;
  };

  const getFeedbackComment = (fb) => {
    if (!fb) return "";
    if (typeof fb === "string") return fb;
    if (language === "en") {
      return fb.translations?.en || fb.comment || "";
    }
    if (fb.translations?.[language]) {
      return fb.translations[language];
    }
    return fb.comment || "";
  };

  const normalizeStr = (str) =>
    (str || "")
      .toLowerCase()
      .replace(/[\u2010-\u2015\u2212]/g, "-")
      .replace(/[^a-z0-9]/g, "");

  const translateCategory = (cat) => {
    if (language === "hi") {
      if (cat === "article" || cat === "Articles" || cat === "Real Stories" || cat === "Stories") return "लेख";
      if (cat === "faq" || cat === "FAQs") return "अक्सर पूछे जाने वाले प्रश्न";
      if (cat === "case-study" || cat === "Case Studies" || cat === "Case Study") return "केस स्टडी";
    } else if (language === "mr") {
      if (cat === "article" || cat === "Articles" || cat === "Real Stories" || cat === "Stories") return "लेख";
      if (cat === "faq" || cat === "FAQs") return "सतत विचारले जाणारे प्रश्न";
      if (cat === "case-study" || cat === "Case Studies" || cat === "Case Study") return "केस स्टडी";
    } else if (language === "es") {
      if (cat === "article" || cat === "Articles" || cat === "Real Stories" || cat === "Stories") return "Artículos";
      if (cat === "faq" || cat === "FAQs") return "Preguntas Frecuentes";
      if (cat === "case-study" || cat === "Case Studies" || cat === "Case Study") return "Casos de Estudio";
    } else if (language === "en") {
      if (cat === "article") return "Articles";
      if (cat === "faq") return "FAQs";
      if (cat === "case-study") return "Case Studies";
    }
    return cat;
  };

  const getArticle = (art) => {
    if (!art) return null;
    if (language === "hi" || language === "mr" || language === "es") {
      const normTitle = normalizeStr(art.title);
      const articleList = language === "hi" ? hindiArticles : language === "mr" ? marathiArticles : spanishArticles;
      const artContentPrefix = typeof art.content === "string" ? art.content.substring(0, 20) : "";
      const matched = articleList.find(
        (h) =>
          (h.englishTitle && normalizeStr(h.englishTitle) === normTitle) ||
          (h.title && normalizeStr(h.title) === normTitle) ||
          (artContentPrefix && typeof h.content === "string" && artContentPrefix === h.content.substring(0, 20))
      );

      const displayCategory = translateCategory(art.category);
      const displaySource =
        art.source === "UNICEF India"
          ? (language === "hi" ? "यूनिसेफ इंडिया" : language === "mr" ? "युनिसेफ इंडिया" : "UNICEF India")
          : art.source === "UNICEF"
          ? (language === "hi" ? "यूनिसेफ" : language === "mr" ? "युनिसेफ" : "UNICEF")
          : art.source === "CBSE"
          ? (language === "hi" ? "सीबीएसई" : language === "mr" ? "सीबीएसई" : "CBSE")
          : art.source === "EduRight Knowledge Hub" || art.source === "EduRights Knowledge Hub"
          ? (language === "hi" ? "EduRights ज्ञान कोष" : language === "mr" ? "EduRights ज्ञान कोष" : language === "es" ? "Centro de Conocimiento EduRights" : "EduRights Knowledge Hub")
          : art.source;

      if (matched) {
        return {
          ...art,
          title: matched.title,
          content: matched.content,
          category: displayCategory,
          source: matched.source || displaySource
        };
      }

      return {
        ...art,
        category: displayCategory,
        source: displaySource
      };
    }

    return art;
  };

  const getArticleList = (articlesArr) => {
    if (!articlesArr || !Array.isArray(articlesArr)) return [];
    if (language === "hi" || language === "mr" || language === "es") {
      return articlesArr.map((art) => getArticle(art));
    }
    return articlesArr;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        formatNumber,
        getModuleTitle,
        getModuleDescription,
        getModuleContent,
        getBadgeName,
        getBadgeDescription,
        getLevelName,
        getQuizData,
        getArticle,
        getArticleList,
        getFeedbackComment,
        translateCategory,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
