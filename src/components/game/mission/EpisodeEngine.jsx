import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  SkipForward,
  BookOpen,
  Video,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  ChevronRight,
  RotateCcw,
  Star,
  X,
  Search,
} from "lucide-react";
import api from "../../../api/axios";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import { useGameAudio } from "../../../context/GameAudioContext";
import WorldBackdrop3D from "../environments/WorldBackdrop3D";
import EpisodeEnvironment from "../environments/EpisodeEnvironment";
import CharacterStage from "../characters/CharacterStage";
import CompanionCharacter from "../characters/CompanionCharacter";
import DialogueBox from "../ui/DialogueBox";
import MissionMiniGame from "./MissionMiniGame";
import VideoPlayer from "../../VideoPlayer";
import CollectibleBadge from "../ui/CollectibleBadge";
import { matchCatalogBadge } from "../../../data/badgeCatalog";
import { EPISODE_SCRIPTS } from "../../../data/episodeScripts";
import { getLocalizedEpisodeScript, getLocalizedRealm } from "../../../data/episodeTranslations";
import { getRealmForModule } from "../../../data/realmConfig";
import { parseModuleContentToChapters } from "../../../utils/moduleStoryParser";

const MODULE_BADGE_MAP = {
  "my-safety-and-identity": "Safety Guardian",
  "my-life-and-wellbeing": "Life Protector",
  "my-learning-and-growth": "Knowledge Seeker",
  "my-voice-and-freedom": "Voice Champion",
  "my-family-equality-and-inclusion": "Equality Hero",
  "my-play-and-privacy": "Play & Privacy Star",
};

const getCheckpointStorageKey = (userId, slug) => `edurights:ep:${userId || "anon"}:${slug}`;

const readLocalCheckpoint = (userId, slug) => {
  try {
    const raw = localStorage.getItem(getCheckpointStorageKey(userId, slug));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
};

const writeLocalCheckpoint = (userId, slug, cp) => {
  try {
    localStorage.setItem(getCheckpointStorageKey(userId, slug), JSON.stringify(cp));
  } catch {
    // ignore storage quota errors
  }
};

const clearLocalCheckpoint = (userId, slug) => {
  try {
    localStorage.removeItem(getCheckpointStorageKey(userId, slug));
  } catch {
    // ignore
  }
};

const validateCheckpoint = (raw, script, quizLength = 10) => {
  if (!raw || typeof raw !== "object") return null;
  if (!script || !Array.isArray(script.acts) || script.acts.length === 0) return null;

  let actIndex = -1;
  if (typeof raw.actId === "string" && raw.actId) {
    actIndex = script.acts.findIndex((a) => a.id === raw.actId);
  }
  if (actIndex < 0) {
    const n = Number(raw.actIndex);
    actIndex = Number.isFinite(n) ? Math.min(script.acts.length - 1, Math.max(0, Math.floor(n))) : 0;
  }

  const targetAct = script.acts[actIndex];
  const stepsLen = Array.isArray(targetAct?.steps) ? targetAct.steps.length : 0;
  const rawStep = Number(raw.stepIndex);
  const stepIndex =
    stepsLen > 0 && Number.isFinite(rawStep)
      ? Math.min(stepsLen - 1, Math.max(0, Math.floor(rawStep)))
      : 0;

  const qCount = Math.max(1, Number(quizLength) || 10);
  const answers = new Array(qCount).fill(null);
  if (Array.isArray(raw.answers)) {
    for (let i = 0; i < Math.min(qCount, raw.answers.length); i++) {
      const val = raw.answers[i];
      if (typeof val === "number" && Number.isFinite(val) && val >= 0) {
        answers[i] = Math.floor(val);
      }
    }
  }

  const checkedMap = {};
  if (raw.checkedMap && typeof raw.checkedMap === "object" && !Array.isArray(raw.checkedMap)) {
    for (const [k, val] of Object.entries(raw.checkedMap)) {
      const idx = Number(k);
      if (!Number.isInteger(idx) || idx < 0 || idx >= qCount) continue;
      if (!val || typeof val !== "object") continue;
      checkedMap[idx] = {
        selectedOption: typeof val.selectedOption === "number" ? val.selectedOption : 0,
        isCorrect: Boolean(val.isCorrect),
        explanation: val.isCorrect && typeof val.explanation === "string" ? val.explanation : "",
      };
    }
  }

  const foundHotspots = Array.isArray(raw.foundHotspots)
    ? raw.foundHotspots.filter((h) => typeof h === "string")
    : [];
  const miniGameDone = Boolean(raw.miniGameDone);

  const answeredCount = answers.filter((a) => a !== null).length;
  const hasMeaningfulProgress =
    actIndex > 0 ||
    stepIndex > 0 ||
    answeredCount > 0 ||
    foundHotspots.length > 0 ||
    miniGameDone;

  if (!hasMeaningfulProgress) return null;

  return {
    actIndex,
    stepIndex,
    actId: targetAct?.id || "",
    answers,
    checkedMap,
    foundHotspots,
    miniGameDone,
    answeredCount,
  };
};

const buildFallbackEpisode = (module, chapters, quizQuestions, t, displayTitle, displayDescription) => {
  const qs = quizQuestions || [];
  const half = Math.ceil(qs.length / 2);
  const title = displayTitle || module.title;
  const description = displayDescription || module.description || t("fallbackDefaultDesc");
  const stepsAct1 = [
    {
      type: "dialogue",
      speaker: "tara",
      leftState: "waving",
      rightState: "idle",
      pipState: "happy",
      text: t("fallbackArrivalLine", { title, description }),
    },
    ...chapters.slice(0, 1).map((c) => ({
      type: "dialogue",
      speaker: "vidya",
      leftState: "idle",
      rightState: "explaining",
      pipState: "curious",
      text: `${c.title}: ${c.storyBody?.[0] || c.whatIsIt?.[0] || ""}`,
    })),
    ...qs.slice(0, half).map((_, idx) => ({
      type: "question",
      quizIndex: idx,
      speaker: "tara",
      isFallback: true,
      promptIntro: t("fallbackCheckpointIntro", { num: idx + 1 }),
    })),
  ];

  const stepsAct2 = [
    { type: "discover", intro: t("fallbackDiscoverIntro") },
    { type: "minigame", intro: t("fallbackMinigameIntro") },
    ...qs.slice(half).map((_, idx) => ({
      type: "question",
      quizIndex: half + idx,
      speaker: "gloop",
      isFallback: true,
      promptIntro: t("fallbackGateIntro", { num: half + idx + 1 }),
    })),
  ];

  return {
    episodeTitle: title,
    acts: [
      {
        id: "fb-1",
        actLabel: t("fallbackScene1Label"),
        environment: "school-gate",
        biome: "world",
        leftChar: "tara",
        rightChar: "vidya",
        companion: "pip",
        steps: stepsAct1,
      },
      {
        id: "fb-2",
        actLabel: t("fallbackScene2Label"),
        environment: "village-bridge",
        biome: "world",
        leftChar: "tara",
        rightChar: "gloop",
        companion: "pip",
        steps: stepsAct2,
      },
    ],
  };
};

const EpisodeEngine = ({ module, progress, onModuleCompleted }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, language, getModuleTitle, getModuleDescription, getModuleContent, getQuizData, getBadgeName, formatNumber } = useLanguage();
  const { sfx, stopSpeaking } = useGameAudio();
  const reduced = useReducedMotion();

  const userId = user?._id || user?.id || "anon";
  const baseRealm = getRealmForModule(module, (module.order || 1) - 1);
  const realm = useMemo(() => getLocalizedRealm(baseRealm, module.slug, language), [baseRealm, module.slug, language]);
  const realmTitle = realm.realmName[language] || realm.realmName.en;
  const displayTitle = getModuleTitle(module);
  const displayDescription = getModuleDescription(module);
  const displayContent = getModuleContent(module);
  const chapters = useMemo(
    () =>
      parseModuleContentToChapters(displayContent, {
        defaultTitle: t("fallbackChapterTitle"),
        defaultLawsTitle: t("fallbackLawsTitle"),
      }),
    [displayContent, t]
  );

  const baseScript = useMemo(() => {
    return EPISODE_SCRIPTS[module.slug] || null;
  }, [module.slug]);

  // Determine validated saved checkpoint on mount (MongoDB priority, localStorage fallback if newer)
  const initialSession = useMemo(() => {
    const dbCp = progress?.episodeCheckpoint || null;
    const localCp = readLocalCheckpoint(userId, module.slug);
    const dbTime = dbCp?.updatedAt ? new Date(dbCp.updatedAt).getTime() : 0;
    const localTime = localCp?.updatedAt ? new Date(localCp.updatedAt).getTime() : 0;
    const chosenRaw = localTime > dbTime ? localCp : dbCp || localCp;

    const validCp = baseScript ? validateCheckpoint(chosenRaw, baseScript, 10) : null;
    if (validCp) {
      return { entryMode: "welcome-back", checkpoint: validCp };
    }
    if (progress?.completed) {
      return { entryMode: "already-completed", checkpoint: null };
    }
    return { entryMode: "playing", checkpoint: null };
  }, [module.slug, progress, userId, baseScript]);

  const [entryMode, setEntryMode] = useState(initialSession.entryMode);
  const [savedCheckpoint, setSavedCheckpoint] = useState(initialSession.checkpoint);

  // Quiz state (real MongoDB quiz without correctIndex upfront)
  const [rawQuiz, setRawQuiz] = useState(null);
  const [quizError, setQuizError] = useState(false);
  const [checkErrorMsg, setCheckErrorMsg] = useState("");
  const [submitErrorMsg, setSubmitErrorMsg] = useState("");
  const [answers, setAnswers] = useState(() => initialSession.checkpoint?.answers || new Array(10).fill(null));
  const [checkedMap, setCheckedMap] = useState(() => initialSession.checkpoint?.checkedMap || {});
  const [checking, setChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState(null);

  // Playback & scene state
  const [actIdx, setActIdx] = useState(() => initialSession.checkpoint?.actIndex || 0);
  const [stepIdx, setStepIdx] = useState(() => initialSession.checkpoint?.stepIndex || 0);
  const [paused, setPaused] = useState(false);
  const [foundHotspots, setFoundHotspots] = useState(() => initialSession.checkpoint?.foundHotspots || []);
  const [activeClue, setActiveClue] = useState("");
  const [showLawScroll, setShowLawScroll] = useState(false);
  const [showVideos, setShowVideos] = useState(false);
  const [miniGameDone, setMiniGameDone] = useState(() => Boolean(initialSession.checkpoint?.miniGameDone));

  // Feedback state after finale
  const [fbRating, setFbRating] = useState(0);
  const [fbHover, setFbHover] = useState(0);
  const [fbComment, setFbComment] = useState("");
  const [fbMsg, setFbMsg] = useState("");
  const [fbSubmitting, setFbSubmitting] = useState(false);

  const loadQuiz = useCallback(async (signalRef) => {
    try {
      setQuizError(false);
      const res = await api.get(`/modules/${module.slug}/quiz`);
      if (signalRef?.cancelled) return;
      if (res.data?.success && res.data?.quiz) {
        const qLen = res.data.quiz.questions?.length || 10;
        setRawQuiz(res.data.quiz);
        setAnswers((prev) => {
          const next = new Array(qLen).fill(null);
          if (Array.isArray(prev)) {
            for (let i = 0; i < Math.min(qLen, prev.length); i++) {
              next[i] = typeof prev[i] === "number" ? prev[i] : null;
            }
          }
          return next;
        });
      } else {
        setQuizError(true);
      }
    } catch (err) {
      if (!signalRef?.cancelled) {
        console.error("Failed to fetch quiz for episode:", err);
        setQuizError(true);
      }
    }
  }, [module.slug]);

  useEffect(() => {
    const signalRef = { cancelled: false };
    loadQuiz(signalRef);
    return () => {
      signalRef.cancelled = true;
    };
  }, [loadQuiz]);

  const activeQuiz = getQuizData(module.slug, rawQuiz);

  const script = useMemo(() => {
    const raw =
      baseScript ||
      buildFallbackEpisode(module, chapters, activeQuiz?.questions || [], t, displayTitle, displayDescription);
    const localized = getLocalizedEpisodeScript(module.slug, language, raw);
    const safeActs =
      Array.isArray(localized?.acts) && localized.acts.length > 0
        ? localized.acts
        : [
            {
              id: "fb-safe",
              actLabel: t("fallbackScene1Label"),
              environment: "school-gate",
              biome: realm.biome || "world",
              leftChar: "tara",
              rightChar: "vidya",
              companion: "pip",
              steps: [{ type: "dialogue", speaker: "tara", text: displayTitle }],
            },
          ];
    return {
      episodeTitle: localized?.episodeTitle || displayTitle,
      acts: safeActs,
    };
  }, [baseScript, module, chapters, activeQuiz, language, t, displayTitle, displayDescription, realm.biome]);

  const safeActIdx = Math.min(Math.max(0, actIdx), Math.max(0, script.acts.length - 1));
  const currentAct = script.acts[safeActIdx] || script.acts[0];
  const safeStepIdx = Math.min(Math.max(0, stepIdx), Math.max(0, (currentAct?.steps?.length || 1) - 1));
  const currentStep = currentAct?.steps?.[safeStepIdx] || { type: "dialogue", speaker: "tara", text: displayTitle };
  const totalActs = script.acts.length;

  const currentCheckpointSnapshot = useMemo(
    () => ({
      actIndex: safeActIdx,
      stepIndex: safeStepIdx,
      actId: currentAct?.id || "",
      answers,
      checkedMap,
      foundHotspots,
      miniGameDone,
      updatedAt: new Date().toISOString(),
    }),
    [safeActIdx, safeStepIdx, currentAct, answers, checkedMap, foundHotspots, miniGameDone]
  );

  // Keep a live ref of latest episode state so unmount / exit flushes cleanly
  const latestCheckpointRef = useRef(currentCheckpointSnapshot);
  useEffect(() => {
    latestCheckpointRef.current = currentCheckpointSnapshot;
  }, [currentCheckpointSnapshot]);

  const persistCheckpoint = useCallback(
    (payload, syncRemote = true) => {
      if (!payload) return;
      const answeredCount = Array.isArray(payload.answers) ? payload.answers.filter((a) => a !== null).length : 0;
      const meaningful =
        payload.actIndex > 0 ||
        payload.stepIndex > 0 ||
        answeredCount > 0 ||
        (payload.foundHotspots?.length || 0) > 0 ||
        Boolean(payload.miniGameDone);

      if (!meaningful) return;

      writeLocalCheckpoint(userId, module.slug, payload);
      if (syncRemote) {
        api
          .put(`/modules/${module.slug}/checkpoint`, {
            ...payload,
            answers: (payload.answers || []).map((a) => (typeof a === "number" ? a : -1)),
          })
          .catch(() => {
            // Local checkpoint already persisted as offline fallback
          });
      }
    },
    [module.slug, userId]
  );

  // Auto-save checkpoint whenever player makes story progress while playing
  useEffect(() => {
    if (entryMode !== "playing" || results) return;
    const snapshot = currentCheckpointSnapshot;
    const answeredCount = snapshot.answers.filter((a) => a !== null).length;
    const meaningful =
      snapshot.actIndex > 0 ||
      snapshot.stepIndex > 0 ||
      answeredCount > 0 ||
      snapshot.foundHotspots.length > 0 ||
      snapshot.miniGameDone;
    if (!meaningful) return;

    writeLocalCheckpoint(userId, module.slug, snapshot);
    const timer = setTimeout(() => {
      persistCheckpoint(snapshot, true);
    }, 220);

    return () => clearTimeout(timer);
  }, [entryMode, results, currentCheckpointSnapshot, persistCheckpoint, userId, module.slug]);

  // Ensure navigation away, tab close, or unmount saves checkpoint & stops TTS cleanly
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (entryMode === "playing" && !results && latestCheckpointRef.current) {
        persistCheckpoint(latestCheckpointRef.current, false);
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      stopSpeaking();
      if (entryMode === "playing" && !results && latestCheckpointRef.current) {
        persistCheckpoint(latestCheckpointRef.current, true);
      }
    };
  }, [entryMode, results, persistCheckpoint, stopSpeaking]);

  const handleExitToMap = () => {
    stopSpeaking();
    sfx.playClick();
    if (entryMode === "playing" && !results && latestCheckpointRef.current) {
      persistCheckpoint(latestCheckpointRef.current, true);
    }
    navigate("/dashboard");
  };

  const handleResumeSaved = () => {
    sfx.playDiscover();
    setSubmitErrorMsg("");
    setCheckErrorMsg("");
    if (savedCheckpoint) {
      const targetLen = activeQuiz?.questions?.length || savedCheckpoint.answers?.length || 10;
      const alignedAnswers = new Array(targetLen).fill(null);
      if (Array.isArray(savedCheckpoint.answers)) {
        for (let i = 0; i < Math.min(targetLen, savedCheckpoint.answers.length); i++) {
          alignedAnswers[i] = typeof savedCheckpoint.answers[i] === "number" ? savedCheckpoint.answers[i] : null;
        }
      }
      setActIdx(savedCheckpoint.actIndex);
      setStepIdx(savedCheckpoint.stepIndex);
      setAnswers(alignedAnswers);
      setCheckedMap(savedCheckpoint.checkedMap);
      setFoundHotspots(savedCheckpoint.foundHotspots);
      setMiniGameDone(savedCheckpoint.miniGameDone);
    }
    setEntryMode("playing");
  };

  const handleStartFresh = async () => {
    sfx.playClick();
    stopSpeaking();
    clearLocalCheckpoint(userId, module.slug);
    setSavedCheckpoint(null);
    setCheckErrorMsg("");
    setSubmitErrorMsg("");
    setActIdx(0);
    setStepIdx(0);
    setFoundHotspots([]);
    setActiveClue("");
    setMiniGameDone(false);
    setCheckedMap({});
    setAnswers(new Array(activeQuiz?.questions?.length || 10).fill(null));
    setResults(null);
    setEntryMode("playing");
    api.delete(`/modules/${module.slug}/checkpoint`).catch(() => {});
  };

  const advanceStep = () => {
    if (paused) setPaused(false);
    setCheckErrorMsg("");
    setSubmitErrorMsg("");
    stopSpeaking();
    sfx.playClick();
    if (safeStepIdx < (currentAct?.steps?.length || 1) - 1) {
      setStepIdx((s) => s + 1);
    } else if (safeActIdx < totalActs - 1) {
      setActIdx((a) => a + 1);
      setStepIdx(0);
      setMiniGameDone(false);
      setActiveClue("");
    } else {
      finishEpisode();
    }
  };

  const skipToNextScene = () => {
    setCheckErrorMsg("");
    setSubmitErrorMsg("");
    stopSpeaking();
    sfx.playClick();
    if (safeActIdx < totalActs - 1) {
      setActIdx((a) => a + 1);
      setStepIdx(0);
      setMiniGameDone(false);
    } else {
      finishEpisode();
    }
  };

  const finishEpisode = async () => {
    if (!activeQuiz || submitting) return;
    const qLen = Array.isArray(activeQuiz?.questions) ? activeQuiz.questions.length : 0;
    if (qLen === 0) {
      setSubmitErrorMsg(t("noQuestionsAvailableMsg"));
      return;
    }
    stopSpeaking();
    setSubmitErrorMsg("");
    const finalAnswers = Array.from({ length: qLen }, (_, i) => (typeof answers[i] === "number" ? answers[i] : 0));
    setSubmitting(true);
    try {
      const res = await api.post(`/modules/${module.slug}/quiz/submit`, { answers: finalAnswers });
      if (res.data?.success) {
        clearLocalCheckpoint(userId, module.slug);
        setSavedCheckpoint(null);
        sfx.playVictory();
        setResults(res.data);
        if (onModuleCompleted) onModuleCompleted(res.data);
      } else {
        setSubmitErrorMsg(res.data?.message || t("quizSubmitErrorMsg"));
      }
    } catch (err) {
      console.error("Episode completion submission failed:", err);
      setSubmitErrorMsg(err.response?.data?.message || t("quizSubmitErrorMsg"));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelectQuizAnswer = async (quizIndex, optIdx) => {
    if (checking || checkedMap[quizIndex]?.isCorrect) return;
    setCheckErrorMsg("");
    setSubmitErrorMsg("");
    const updated = [...answers];
    updated[quizIndex] = optIdx;
    setAnswers(updated);

    setChecking(true);
    try {
      const res = await api.post(`/modules/${module.slug}/quiz/check`, {
        questionIndex: quizIndex,
        selectedOption: optIdx,
      });
      if (res.data?.success) {
        if (res.data.isCorrect) {
          sfx.playCorrect();
        } else {
          sfx.playWrong();
        }
        const localizedExp = res.data.isCorrect
          ? (language !== "en" ? activeQuiz?.questions?.[quizIndex]?.explanation : "") ||
            res.data.translatedExplanations?.[language] ||
            res.data.explanation ||
            activeQuiz?.questions?.[quizIndex]?.explanation
          : "";

        setCheckedMap((prev) => {
          const nextMap = {
            ...prev,
            [quizIndex]: {
              selectedOption: optIdx,
              isCorrect: Boolean(res.data.isCorrect),
              explanation: localizedExp,
              translatedExplanations: res.data.isCorrect ? res.data.translatedExplanations || {} : {},
            },
          };
          persistCheckpoint(
            {
              ...(latestCheckpointRef.current || {}),
              answers: updated,
              checkedMap: nextMap,
              updatedAt: new Date().toISOString(),
            },
            true
          );
          return nextMap;
        });
      } else {
        setCheckErrorMsg(t("quizCheckErrorMsg"));
      }
    } catch (err) {
      console.error("Failed to validate episode question:", err);
      setCheckErrorMsg(err.response?.data?.message || t("quizCheckErrorMsg"));
    } finally {
      setChecking(false);
    }
  };

  const handleRetryQuestion = (quizIndex) => {
    sfx.playClick();
    setCheckErrorMsg("");
    setCheckedMap((prev) => {
      const next = { ...prev };
      delete next[quizIndex];
      return next;
    });
  };

  const handleSubmitFeedback = async () => {
    if (!fbRating) return;
    setFbSubmitting(true);
    setFbMsg("");
    try {
      await api.post("/feedback", {
        moduleId: module._id,
        rating: fbRating,
        comment: fbComment.trim(),
      });
      sfx.playCorrect();
      setFbMsg(t("feedbackSavedMsg"));
    } catch {
      setFbMsg(t("feedbackSaveErrorMsg"));
    } finally {
      setFbSubmitting(false);
    }
  };

  const lawScrollModal = (
    <AnimatePresence>
      {showLawScroll && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowLawScroll(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.65)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            zIndex: 130,
          }}
        >
          <motion.div
            initial={reduced ? {} : { scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={reduced ? {} : { scale: 0.92, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="storybook-wood-panel"
            style={{ maxWidth: 780, width: "100%", maxHeight: "88vh", overflowY: "auto", padding: 26, position: "relative" }}
          >
            <button
              type="button"
              aria-label="Close Law Scroll"
              onClick={() => setShowLawScroll(false)}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                width: 34,
                height: 34,
                borderRadius: "50%",
                border: "2px solid #D97706",
                background: "#FFFFFF",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={18} />
            </button>

            <h2 style={{ margin: "0 0 14px", fontSize: 24, color: "#1E293B", display: "flex", alignItems: "center", gap: 8 }}>
              <BookOpen size={22} color="#0F766E" /> {displayTitle} — {t("lawsScrollTitle")}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {chapters.map((ch, ci) => (
                <div key={ci} className="storybook-panel" style={{ padding: 18 }}>
                  <h3 style={{ margin: "0 0 8px", fontSize: 19, color: "#0F766E" }}>{ch.title}</h3>
                  {ch.whatIsIt.map((p, pi) => (
                    <p key={pi} style={{ margin: "0 0 8px", fontSize: 14.5, lineHeight: 1.55 }}>{p}</p>
                  ))}
                  {ch.solutions.length > 0 && (
                    <ul style={{ margin: "6px 0", paddingLeft: 20 }}>
                      {ch.solutions.map((s, si) => (
                        <li key={si} style={{ fontSize: 14, marginBottom: 4 }}>{s}</li>
                      ))}
                    </ul>
                  )}
                  {ch.laws.length > 0 && (
                    <div style={{ marginTop: 8, padding: 10, borderRadius: 12, background: "#E0F2FE" }}>
                      <strong style={{ fontSize: 13.5, color: "#1E293B" }}>{ch.lawsTitle}</strong>
                      <ul style={{ margin: "4px 0 0", paddingLeft: 18 }}>
                        {ch.laws.map((lw, lwi) => (
                          <li key={lwi} style={{ fontSize: 13.5 }}>{lw}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // =========================================================================
  // GRAND FINALE CELEBRATION SCREEN
  // =========================================================================
  if (results) {
    const passed = results.score >= 70;
    const unlockedBadges = (results.newBadges || [results.newBadge]).filter(Boolean);

    return (
      <WorldBackdrop3D biome={currentAct.biome || realm.biome} className="game-shell">
        <main className="mission-stage-wrap" style={{ maxWidth: 920 }}>
          <motion.div
            initial={reduced ? {} : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="storybook-panel"
            style={{ padding: "30px 28px", textAlign: "center" }}
          >
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 10 }}>
              <CharacterStage character="tara" state={passed ? "celebrating" : "waving"} size={145} />
              <CompanionCharacter state={passed ? "cheering" : "happy"} size={92} />
              <CharacterStage character="gloop" state={passed ? "clapping" : "idle"} size={120} />
            </div>

            <div style={{ fontSize: 13, fontWeight: 800, color: "#0F766E", textTransform: "uppercase", letterSpacing: 0.8, marginTop: 8 }}>
              {t("episodeCompleteTag")} · {realmTitle}
            </div>
            <h1 style={{ margin: "4px 0 8px", fontSize: 32, color: "#1E293B" }}>
              {script.episodeTitle}
            </h1>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18, flexWrap: "wrap", margin: "18px 0" }}>
              <div
                style={{
                  width: 118,
                  height: 118,
                  borderRadius: "50%",
                  background: passed
                    ? "linear-gradient(135deg, #0F766E, #0284C7)"
                    : "linear-gradient(135deg, #E11D48, #F59E0B)",
                  color: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "4px solid #F59E0B",
                  boxShadow: "0 10px 24px rgba(15, 118, 110, 0.3)",
                }}
              >
                <span style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 700 }}>
                  {formatNumber(results.score)}%
                </span>
                <span style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>
                  {passed ? t("questConquered") : t("keepExploring")}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
                <div
                  style={{
                    padding: "9px 18px",
                    borderRadius: 999,
                    background: "#FEF3C7",
                    border: "2.5px solid #F59E0B",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    color: "#1E293B",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <Sparkles size={17} color="#D97706" />
                  {t("xpEarned", { points: formatNumber(results.pointsEarned), total: formatNumber(results.totalPoints) })}
                </div>

                {unlockedBadges.length > 0 && (
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {unlockedBadges.map((b, bi) => {
                      const cat = matchCatalogBadge(b.name);
                      const def = {
                        ...(cat || {}),
                        ...b,
                        id: cat?.id || b.icon || `u-${bi}`,
                        tier: b.tier || cat?.tier || "gold",
                      };
                      return (
                        <div
                          key={bi}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "6px 14px",
                            borderRadius: 16,
                            background: "#E0F2FE",
                            border: "2px solid #0F766E",
                            color: "#1E293B",
                            fontWeight: 800,
                            fontSize: 13.5,
                          }}
                        >
                          <CollectibleBadge badgeDef={def} earned size={40} />
                          <span>{t("earnedStatus")}: {getBadgeName(b)}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
              <button
                type="button"
                className="game-btn game-btn-primary"
                onClick={() => navigate("/dashboard")}
              >
                <ArrowLeft size={17} /> {t("backToDashboard")}
              </button>
              <button
                type="button"
                className="game-btn game-btn-gold"
                onClick={handleStartFresh}
              >
                <RotateCcw size={16} /> {t("replayEpisodeBtn")}
              </button>
            </div>

            {/* Optional Feedback Card when completed */}
            {(passed || progress?.completed) && (
              <div style={{ marginTop: 26, paddingTop: 22, borderTop: "2px dashed #FDE68A", textAlign: "left" }}>
                <h3 style={{ margin: "0 0 10px", fontSize: 19, color: "#1E293B" }}>
                  {t("shareFeedbackTitle")}
                </h3>
                <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="feedback-star-btn"
                      onClick={() => setFbRating(s)}
                      onMouseEnter={() => setFbHover(s)}
                      onMouseLeave={() => setFbHover(0)}
                      aria-label={`Rate ${s} stars`}
                    >
                      <Star
                        size={26}
                        fill={s <= (fbHover || fbRating) ? "#F59E0B" : "none"}
                        color={s <= (fbHover || fbRating) ? "#D97706" : "#CBD5E1"}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  className="feedback-textarea"
                  placeholder={t("feedbackPlaceholder")}
                  value={fbComment}
                  onChange={(e) => setFbComment(e.target.value)}
                  rows={2}
                />
                {fbMsg && <p style={{ fontWeight: 700, color: "#0F766E", margin: "8px 0 0" }}>{fbMsg}</p>}
                <button
                  type="button"
                  className="game-btn game-btn-purple"
                  style={{ marginTop: 10, padding: "9px 18px", fontSize: 14 }}
                  disabled={fbSubmitting || !fbRating}
                  onClick={handleSubmitFeedback}
                >
                  {fbSubmitting ? t("savingLabel") : t("submitRating")}
                </button>
              </div>
            )}
          </motion.div>
        </main>
      </WorldBackdrop3D>
    );
  }

  // =========================================================================
  // WELCOME BACK RESUME GATE (Unfinished Module With Valid Checkpoint)
  // =========================================================================
  if (entryMode === "welcome-back" && savedCheckpoint) {
    const resumeAct = script.acts[savedCheckpoint.actIndex] || script.acts[0];
    const totalQuestions = activeQuiz?.questions?.length || 10;

    return (
      <WorldBackdrop3D biome={resumeAct?.biome || realm.biome} className="game-shell">
        <main className="mission-stage-wrap" style={{ maxWidth: 820 }}>
          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="storybook-panel"
            style={{ padding: "30px 28px", textAlign: "center" }}
          >
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 10 }}>
              <CharacterStage character="tara" state="waving" size={140} />
              <CompanionCharacter state="happy" size={88} />
            </div>

            <div style={{ fontSize: 13, fontWeight: 800, color: "#0F766E", textTransform: "uppercase", letterSpacing: 0.8, marginTop: 8 }}>
              {realmTitle} · {t("welcomeBackEpisodeTag")}
            </div>
            <h1 style={{ margin: "6px 0 8px", fontSize: 30, color: "#095957" }}>
              {t("welcomeBackEpisodeTitle")}
            </h1>
            <p style={{ margin: "0 auto 18px", maxWidth: 560, fontSize: 15, color: "#475569", lineHeight: 1.55 }}>
              {t("welcomeBackEpisodeDesc", { title: displayTitle })}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 12,
                flexWrap: "wrap",
                marginBottom: 22,
              }}
            >
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: 16,
                  background: "#E0F2FE",
                  border: "2px solid #0284C7",
                  color: "#0369A1",
                  fontWeight: 800,
                  fontSize: 13.5,
                }}
              >
                {t("sceneCheckpointLabel")}: {resumeAct?.actLabel || `${savedCheckpoint.actIndex + 1}`}
              </div>
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: 16,
                  background: "#FEF3C7",
                  border: "2px solid #F59E0B",
                  color: "#78350F",
                  fontWeight: 800,
                  fontSize: 13.5,
                }}
              >
                {t("questionsAnsweredLabel")}: {formatNumber(savedCheckpoint.answeredCount)} / {formatNumber(totalQuestions)}
              </div>
              {savedCheckpoint.foundHotspots.length > 0 && (
                <div
                  style={{
                    padding: "10px 16px",
                    borderRadius: 16,
                    background: "#F0FDF4",
                    border: "2px solid #14B8A6",
                    color: "#0F766E",
                    fontWeight: 800,
                    fontSize: 13.5,
                  }}
                >
                  {t("cluesFoundLabel")}: {formatNumber(savedCheckpoint.foundHotspots.length)}
                </div>
              )}
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
              <button type="button" className="game-btn game-btn-primary" onClick={handleResumeSaved}>
                <Play size={18} /> {t("continueFromCheckpointBtn")}
              </button>
              <button type="button" className="game-btn game-btn-gold" onClick={handleStartFresh}>
                <RotateCcw size={16} /> {t("startFromBeginningBtn")}
              </button>
              <button type="button" className="game-btn game-btn-ghost" onClick={handleExitToMap}>
                <ArrowLeft size={16} /> {t("worldMapBtn")}
              </button>
            </div>
          </motion.div>
        </main>
      </WorldBackdrop3D>
    );
  }

  // =========================================================================
  // ALREADY COMPLETED OVERVIEW (Safe Resume State for Completed Modules)
  // =========================================================================
  if (entryMode === "already-completed") {
    const modBadgeCfg = module.badge;
    const isBadgeEnabled = !modBadgeCfg || modBadgeCfg.enabled !== false;
    const badgeName = isBadgeEnabled ? (modBadgeCfg?.name || MODULE_BADGE_MAP[module.slug] || "") : "";
    const cat = badgeName ? matchCatalogBadge(badgeName) : null;
    const badgeDef = isBadgeEnabled && badgeName
      ? {
          ...(cat || {}),
          ...(modBadgeCfg || {}),
          id: cat?.id || modBadgeCfg?.icon || module.slug || "award",
          name: badgeName,
          tier: modBadgeCfg?.tier || cat?.tier || "gold",
        }
      : null;
    const savedScore = progress?.quizScore ?? 100;

    return (
      <WorldBackdrop3D biome={realm.biome} className="game-shell">
        <main className="mission-stage-wrap" style={{ maxWidth: 860 }}>
          <motion.div
            initial={reduced ? {} : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="storybook-panel"
            style={{ padding: "30px 28px", textAlign: "center" }}
          >
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 10 }}>
              <CharacterStage character="tara" state="celebrating" size={140} />
              <CompanionCharacter state="cheering" size={88} />
            </div>

            <div style={{ fontSize: 13, fontWeight: 800, color: "#15803D", textTransform: "uppercase", letterSpacing: 0.8, marginTop: 8 }}>
              {t("alreadyCompletedTag")} · {realmTitle}
            </div>
            <h1 style={{ margin: "6px 0 8px", fontSize: 30, color: "#064E3B" }}>
              {displayTitle}
            </h1>
            <p style={{ margin: "0 auto 18px", maxWidth: 540, fontSize: 15, color: "#475569", lineHeight: 1.55 }}>
              {t("alreadyCompletedDesc", { score: formatNumber(savedScore) })}
            </p>

            {badgeDef && (
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 18px",
                    borderRadius: 18,
                    background: "#DCFCE7",
                    border: "2px solid #16A34A",
                    color: "#15803D",
                    fontWeight: 800,
                    fontSize: 14,
                  }}
                >
                  <CollectibleBadge badgeDef={badgeDef} earned size={42} />
                  <span>{t("badgeEarnedLabel")}: {getBadgeName(badgeDef.name)}</span>
                </div>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
              <button type="button" className="game-btn game-btn-primary" onClick={handleStartFresh}>
                <Play size={17} /> {t("replayEpisodeBtn")}
              </button>
              <button
                type="button"
                className="game-btn game-btn-gold"
                onClick={() => {
                  sfx.playClick();
                  setShowLawScroll(true);
                }}
              >
                <BookOpen size={17} /> {t("openLawsScrollBtn")}
              </button>
              <button type="button" className="game-btn game-btn-ghost" onClick={handleExitToMap}>
                <ArrowLeft size={16} /> {t("backToWorldMapBtn")}
              </button>
            </div>
          </motion.div>
        </main>
        {lawScrollModal}
      </WorldBackdrop3D>
    );
  }

  // =========================================================================
  // ACTIVE ANIMATED EPISODE STAGE
  // =========================================================================
  const qObj = currentStep.type === "question" ? activeQuiz?.questions?.[currentStep.quizIndex] : null;
  const qCheck = currentStep.type === "question" ? checkedMap[currentStep.quizIndex] : null;

  const speaker =
    currentStep.type === "question"
      ? qCheck
        ? qCheck.isCorrect
          ? "tara"
          : "pip"
        : currentStep.speaker || "tara"
      : currentStep.speaker || "tara";

  const leftChar = currentAct.leftChar || "tara";
  const rightChar = currentAct.rightChar || "aarav";

  const leftState =
    currentStep.type === "question"
      ? qCheck
        ? qCheck.isCorrect
          ? "celebrating"
          : "thinking"
        : "talking"
      : currentStep.leftState || "idle";

  const rightState =
    currentStep.type === "question"
      ? qCheck
        ? qCheck.isCorrect
          ? "cheering"
          : "idle"
        : "idle"
      : currentStep.rightState || "idle";

  const pipState =
    currentStep.type === "question"
      ? qCheck
        ? qCheck.isCorrect
          ? "cheering"
          : "oops"
        : "curious"
      : currentStep.pipState || "idle";

  return (
    <WorldBackdrop3D biome={currentAct.biome || realm.biome} className="game-shell">
      <main className="mission-stage-wrap">
        {/* Top Episode Control Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            flexWrap: "wrap",
            marginBottom: 12,
          }}
        >
          <button
            type="button"
            className="game-btn game-btn-ghost"
            style={{ padding: "8px 14px", fontSize: 13.5 }}
            onClick={handleExitToMap}
          >
            <ArrowLeft size={15} /> {t("worldMapBtn")}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                background: "rgba(255, 253, 249, 0.94)",
                border: "2px solid #F59E0B",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 13,
                color: "#1E293B",
              }}
            >
              {realmTitle}: {script.episodeTitle}
            </span>

            <button
              type="button"
              className="game-btn game-btn-ghost"
              style={{ padding: "7px 12px", fontSize: 13 }}
              onClick={() => {
                sfx.playClick();
                setPaused((p) => !p);
              }}
              title={paused ? t("resumeBtn") : t("pauseEpisode")}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
              <span>{paused ? t("resumeBtn") : t("pauseEpisode")}</span>
            </button>

            <button
              type="button"
              className="game-btn game-btn-ghost"
              style={{ padding: "7px 12px", fontSize: 13 }}
              onClick={skipToNextScene}
            >
              <SkipForward size={15} />
              <span>{t("skipScene")}</span>
            </button>

            {module.videoUrls?.length > 0 && (
              <button
                type="button"
                className="game-btn game-btn-purple"
                style={{ padding: "7px 12px", fontSize: 13 }}
                onClick={() => {
                  sfx.playDiscover();
                  setShowVideos((v) => !v);
                }}
              >
                <Video size={15} />
                <span>{t("videosBtn")} ({formatNumber(module.videoUrls.length)})</span>
              </button>
            )}

            <button
              type="button"
              className="game-btn game-btn-gold"
              style={{ padding: "7px 12px", fontSize: 13 }}
              onClick={() => {
                sfx.playClick();
                setShowLawScroll(true);
              }}
            >
              <BookOpen size={15} />
              <span>{t("lawsScrollBtn")}</span>
            </button>
          </div>
        </div>

        {/* Scene / Act Step Indicator */}
        <div className="mission-progress-steps" role="tablist" aria-label="Episode scenes">
          {script.acts.map((act, idx) => (
            <button
              key={act.id}
              type="button"
              className={`mission-step-pill ${safeActIdx === idx ? "active" : safeActIdx > idx ? "done" : ""}`}
              onClick={() => {
                stopSpeaking();
                sfx.playClick();
                setActIdx(idx);
                setStepIdx(0);
              }}
            >
              {act.actLabel}
            </button>
          ))}
        </div>

        {/* Optional Video Player Drawer */}
        {showVideos && module.videoUrls?.length > 0 && (
          <div className="storybook-panel" style={{ padding: 18, marginBottom: 16 }}>
            <VideoPlayer videos={module.videoUrls} />
          </div>
        )}

        {/* =====================================================
            ANIMATED GAME SCENE VIEWPORT
        ====================================================== */}
        {currentStep.type === "minigame" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <MissionMiniGame
              miniGame={realm.miniGame}
              onComplete={() => setMiniGameDone(true)}
            />
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                type="button"
                className={`game-btn ${miniGameDone ? "game-btn-gold" : "game-btn-primary"}`}
                onClick={advanceStep}
              >
                <span>{miniGameDone ? t("awesomeContinueStory") : t("continueStoryBtn")}</span>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        ) : currentStep.type === "discover" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="discovery-scene-arena">
              <EpisodeEnvironment env={currentAct.environment} />
              {(realm.hotspots || []).map((spot) => {
                const found = foundHotspots.includes(spot.id);
                return (
                  <motion.button
                    key={spot.id}
                    type="button"
                    className={`hotspot-pin ${found ? "found" : ""}`}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    whileHover={reduced ? {} : { scale: 1.07 }}
                    whileTap={reduced ? {} : { scale: 0.95 }}
                    onClick={() => {
                      sfx.playDiscover();
                      if (!found) setFoundHotspots((prev) => [...prev, spot.id]);
                      setActiveClue(`${spot.label}: ${spot.clue}`);
                    }}
                  >
                    {found ? <CheckCircle2 size={17} color="#16A34A" /> : <Search size={17} color="#D97706" />}
                    <span>{spot.label}</span>
                  </motion.button>
                );
              })}
            </div>

            <DialogueBox
              speaker="pip"
              paused={paused}
              characterState={activeClue ? "cheering" : "curious"}
              text={activeClue || currentStep.intro}
              actionLabel={t("continueAdventureBtn")}
              onNext={advanceStep}
            />
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Animated Scene Stage with Entering / Reacting Characters */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentAct.id}
                initial={reduced ? {} : { opacity: 0.25, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="episode-viewport"
              >
                <EpisodeEnvironment env={currentAct.environment} />

                {/* Stage Actors Facing Each Other */}
                <div
                  style={{
                    position: "relative",
                    zIndex: 5,
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: "16px 24px 0",
                    flexWrap: "wrap",
                  }}
                >
                  <motion.div
                    key={`${currentAct.id}-left`}
                    initial={reduced ? {} : { x: -75, opacity: 0 }}
                    animate={paused ? {} : { x: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 90, damping: 14 }}
                    style={{ display: "flex", alignItems: "flex-end", gap: 4 }}
                  >
                    <CharacterStage character={leftChar} state={paused ? "idle" : leftState} size={160} />
                    {currentAct.companion && leftChar !== "pip" && (
                      <CompanionCharacter state={paused ? "idle" : pipState} size={94} />
                    )}
                  </motion.div>

                  <motion.div
                    key={`${currentAct.id}-right`}
                    initial={reduced ? {} : { x: 75, opacity: 0 }}
                    animate={paused ? {} : { x: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 90, damping: 14 }}
                    style={{ display: "flex", alignItems: "flex-end" }}
                  >
                    <CharacterStage
                      character={rightChar}
                      state={paused ? "idle" : rightState}
                      size={156}
                      flip={rightChar !== "gloop" && rightChar !== "vidya"}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dialogue or Paused Interactive Question */}
            {currentStep.type === "dialogue" ? (
              <DialogueBox
                speaker={speaker}
                characterState={paused ? "idle" : leftState}
                paused={paused}
                text={currentStep.text}
                actionLabel={
                  safeStepIdx === (currentAct?.steps?.length || 1) - 1 && safeActIdx === totalActs - 1
                    ? submitting
                      ? t("finishingEpisodeBtn")
                      : t("completeEpisodeBtn")
                    : t("continueBtn")
                }
                onNext={advanceStep}
              />
            ) : currentStep.type === "question" && qObj && Array.isArray(qObj.options) ? (() => {
              const qExplanation = qCheck?.isCorrect
                ? (language !== "en" ? qObj?.explanation : "") ||
                  qCheck?.translatedExplanations?.[language] ||
                  qCheck?.explanation
                : "";
              return (
              <DialogueBox
                speaker={speaker}
                paused={paused}
                characterState={qCheck ? (qCheck.isCorrect ? "celebrating" : "oops") : "talking"}
                text={
                  qCheck
                    ? qCheck.isCorrect
                      ? `${t("thatRightPrefix")} ${qExplanation || t("youProtectedRightFallback")}`
                      : `${t("goodTryPrefix")} ${t("tryAgainOptionFallback")}`
                    : currentStep.isFallback && currentStep.promptIntro
                      ? `${currentStep.promptIntro} — "${qObj.question}"`
                      : qObj.question
                }
              >
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 10 }}>
                  {qObj.options.map((opt, oi) => {
                    const isPicked = answers[currentStep.quizIndex] === oi || qCheck?.selectedOption === oi;
                    const isCorrectReveal = Boolean(qCheck && qCheck.isCorrect && isPicked);
                    const isWrongReveal = Boolean(qCheck && !qCheck.isCorrect && isPicked);
                    const isLocked = Boolean(qCheck?.isCorrect) || checking;

                    return (
                      <button
                        key={oi}
                        type="button"
                        className="game-quiz-option"
                        disabled={isLocked}
                        onClick={() => handleSelectQuizAnswer(currentStep.quizIndex, oi)}
                        style={{
                          padding: "13px 16px",
                          borderRadius: 16,
                          border: `2.5px solid ${
                            isCorrectReveal
                              ? "#16A34A"
                              : isWrongReveal
                              ? "#E11D48"
                              : isPicked
                              ? "#14B8A6"
                              : "#CBD5E1"
                          }`,
                          background: isCorrectReveal
                            ? "#DCFCE7"
                            : isWrongReveal
                            ? "#FFF0EC"
                            : isPicked
                            ? "#E0F2FE"
                            : "#FFFFFF",
                          color: "#1E293B",
                          fontWeight: 700,
                          fontSize: 14.5,
                          textAlign: "left",
                          cursor: isLocked ? "default" : "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 8,
                        }}
                      >
                        <span>{opt}</span>
                        {isCorrectReveal && <CheckCircle2 size={18} color="#16A34A" />}
                      </button>
                    );
                  })}
                </div>

                {checking && (
                  <p style={{ color: "#0F766E", fontWeight: 700, margin: "10px 0 0", fontSize: 13.5 }}>
                    {t("checkingAnswerMsg")}
                  </p>
                )}

                {checkErrorMsg && (
                  <p style={{ color: "#E11D48", fontWeight: 700, margin: "10px 0 0", fontSize: 13.5 }}>
                    {checkErrorMsg}
                  </p>
                )}

                {submitErrorMsg && (
                  <p style={{ color: "#E11D48", fontWeight: 700, margin: "10px 0 0", fontSize: 13.5 }}>
                    {submitErrorMsg}
                  </p>
                )}

                {/* Story waits for player until they answer, then lets them retry or resume */}
                {qCheck && (
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
                    {!qCheck.isCorrect && (
                      <button
                        type="button"
                        className="game-btn game-btn-coral"
                        onClick={() => handleRetryQuestion(currentStep.quizIndex)}
                      >
                        <RotateCcw size={16} /> {t("tryAnotherAnswerBtn")}
                      </button>
                    )}
                    <button
                      type="button"
                      className="game-btn game-btn-primary"
                      disabled={submitting}
                      onClick={advanceStep}
                    >
                      <span>
                        {safeStepIdx === (currentAct?.steps?.length || 1) - 1 && safeActIdx === totalActs - 1
                          ? submitting
                            ? t("finishingEpisodeBtn")
                            : t("claimRewardsBtn")
                          : t("resumeStoryBtn")}
                      </span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </DialogueBox>
              );
            })() : currentStep.type === "question" ? (
              <DialogueBox
                speaker="tara"
                paused={paused}
                text={
                  quizError
                    ? t("quizTimeoutMsg")
                    : t("preparingCheckpoint")
                }
                secondaryAction={
                  quizError ? (
                    <button
                      type="button"
                      className="game-btn game-btn-gold"
                      onClick={() => loadQuiz({ cancelled: false })}
                    >
                      <RotateCcw size={16} /> {t("retryQuestionsBtn")}
                    </button>
                  ) : null
                }
                actionLabel={quizError ? t("skipQuestionBtn") : undefined}
                onNext={quizError ? advanceStep : undefined}
              />
            ) : (
              <DialogueBox
                speaker="tara"
                paused={paused}
                text={t("loadingNextScene")}
                actionLabel={t("continueBtn")}
                onNext={advanceStep}
              />
            )}
          </div>
        )}
      </main>

      {/* FULL LEGAL SCROLL REFERENCE MODAL (Preserves 100% of MongoDB Educational Content) */}
      {lawScrollModal}
    </WorldBackdrop3D>
  );
};

export default EpisodeEngine;
