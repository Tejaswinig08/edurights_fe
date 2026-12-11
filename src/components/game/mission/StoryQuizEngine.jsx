import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, XCircle, Sparkles, Award, ChevronRight, ArrowLeft, RotateCcw } from "lucide-react";
import api from "../../../api/axios";
import { useLanguage } from "../../../context/LanguageContext";
import { useGameAudio } from "../../../context/GameAudioContext";
import ExplorerCharacter from "../characters/ExplorerCharacter";
import CompanionCharacter from "../characters/CompanionCharacter";
import ChallengeCharacter from "../characters/ChallengeCharacter";
import DialogueBox from "../ui/DialogueBox";

/**
 * Reusable Story-Integrated Quiz Engine
 * Preserves secure server-side validation:
 * - Never exposes correctIndex in initial GET /modules/:slug/quiz payload
 * - Validates per-question via POST /modules/:slug/quiz/check
 * - Persists XP, level-up, badges, and progress via POST /modules/:slug/quiz/submit
 */
const StoryQuizEngine = ({ slug, onCompleted }) => {
  const navigate = useNavigate();
  const { t, language, getBadgeName, getQuizData, formatNumber } = useLanguage();
  const { sfx } = useGameAudio();
  const reduced = useReducedMotion();

  const [rawQuiz, setRawQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [lockedReqLevel, setLockedReqLevel] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [checkedMap, setCheckedMap] = useState({});
  const [checking, setChecking] = useState(false);
  const [checkErrorMsg, setCheckErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitErrorMsg, setSubmitErrorMsg] = useState("");
  const [results, setResults] = useState(null);

  const fetchQuiz = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError("");
      setLockedReqLevel(null);
      const res = await api.get(`/modules/${slug}/quiz`);
      if (res.data?.success && res.data?.quiz) {
        const qList = Array.isArray(res.data.quiz.questions) ? res.data.quiz.questions : [];
        setRawQuiz(res.data.quiz);
        setAnswers(new Array(qList.length).fill(null));
        setCheckedMap({});
        setCurrentIdx(0);
        setCheckErrorMsg("");
        setSubmitErrorMsg("");
        setResults(null);
      } else {
        setLoadError(t("quizNotAvailable"));
      }
    } catch (err) {
      if (err.response?.status === 403 && err.response?.data?.code === "MODULE_LOCKED") {
        setLockedReqLevel(err.response.data.requiredLevel || 2);
      } else {
        console.error("Failed to load quiz", err);
        setLoadError(t("loadDataErrorMsg"));
      }
    } finally {
      setLoading(false);
    }
  }, [slug, t]);

  useEffect(() => {
    fetchQuiz();
  }, [fetchQuiz]);

  const activeQuiz = getQuizData(slug, rawQuiz);

  const handleSelectOption = async (optIndex) => {
    if (checking || checkedMap[currentIdx]?.isCorrect) return; // lock once solved or while checking
    setCheckErrorMsg("");
    const updated = [...answers];
    updated[currentIdx] = optIndex;
    setAnswers(updated);

    // Server-side immediate feedback validation
    setChecking(true);
    try {
      const res = await api.post(`/modules/${slug}/quiz/check`, {
        questionIndex: currentIdx,
        selectedOption: optIndex,
      });
      if (res.data?.success) {
        if (res.data.isCorrect) {
          sfx.playCorrect();
        } else {
          sfx.playWrong();
        }
        const localizedExp = res.data.isCorrect
          ? (language !== "en" ? activeQuiz?.questions?.[currentIdx]?.explanation : "") ||
            res.data.translatedExplanations?.[language] ||
            res.data.explanation ||
            activeQuiz?.questions?.[currentIdx]?.explanation
          : "";

        setCheckedMap((prev) => ({
          ...prev,
          [currentIdx]: {
            selectedOption: optIndex,
            isCorrect: Boolean(res.data.isCorrect),
            explanation: localizedExp,
            translatedExplanations: res.data.isCorrect ? res.data.translatedExplanations || {} : {},
          },
        }));
      } else {
        setCheckErrorMsg(t("quizCheckErrorMsg"));
      }
    } catch (err) {
      console.error("Error validating question:", err);
      setCheckErrorMsg(err.response?.data?.message || t("quizCheckErrorMsg"));
      sfx.playClick();
    } finally {
      setChecking(false);
    }
  };

  const handleSubmitAll = async () => {
    if (submitting) return;
    setSubmitting(true);
    setSubmitErrorMsg("");
    try {
      const res = await api.post(`/modules/${slug}/quiz/submit`, { answers });
      if (res.data?.success) {
        sfx.playVictory();
        setResults(res.data);
        if (onCompleted) onCompleted(res.data);
      } else {
        setSubmitErrorMsg(res.data?.message || t("quizSubmitErrorMsg"));
      }
    } catch (err) {
      console.error("Submission failed", err);
      setSubmitErrorMsg(err.response?.data?.message || t("quizSubmitErrorMsg"));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="storybook-panel" style={{ padding: 28, textAlign: "center" }}>
        <ChallengeCharacter state="idle" size={120} />
        <p style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700 }}>{t("loadingQuiz")}</p>
      </div>
    );
  }

  if (lockedReqLevel !== null) {
    return (
      <div className="storybook-panel" style={{ padding: 28, textAlign: "center" }}>
        <ChallengeCharacter state="idle" size={110} />
        <p style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#095957" }}>
          {t("lockedModuleDesc", { level: formatNumber(lockedReqLevel) })}
        </p>
        <button type="button" className="game-btn game-btn-primary" onClick={() => navigate("/dashboard")}>
          <ArrowLeft size={16} /> {t("backToDashboard")}
        </button>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="storybook-panel" style={{ padding: 28, textAlign: "center" }}>
        <ChallengeCharacter state="idle" size={110} />
        <p style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#B91C1C" }}>
          {loadError}
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          <button type="button" className="game-btn game-btn-primary" onClick={fetchQuiz}>
            <RotateCcw size={16} /> {t("retryBtn")}
          </button>
          <button type="button" className="game-btn game-btn-ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft size={16} /> {t("backToDashboard")}
          </button>
        </div>
      </div>
    );
  }

  if (!activeQuiz || !Array.isArray(activeQuiz.questions) || activeQuiz.questions.length === 0) {
    return (
      <div className="storybook-panel" style={{ padding: 28, textAlign: "center" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700 }}>
          {!activeQuiz ? t("quizNotAvailable") : t("noQuestionsAvailableMsg")}
        </p>
        <button type="button" className="game-btn game-btn-primary" onClick={() => navigate("/dashboard")}>
          <ArrowLeft size={16} /> {t("backToDashboard")}
        </button>
      </div>
    );
  }

  // ==========================================
  // VICTORY & CELEBRATION RESULTS SCREEN
  // ==========================================
  if (results) {
    const passed = results.score >= 70;
    return (
      <motion.div
        initial={reduced ? {} : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="storybook-panel"
        style={{ padding: 28 }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6 }}>
            <ExplorerCharacter state={passed ? "celebrating" : "waving"} size={140} />
            <CompanionCharacter state={passed ? "cheering" : "happy"} size={92} />
            <ChallengeCharacter state={passed ? "clapping" : "idle"} size={115} />
          </div>

          <h2 style={{ margin: 0, fontSize: 30, color: passed ? "#15803D" : "#B45309" }}>
            {t("quizCompleted")}
          </h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              flexWrap: "wrap",
              marginTop: 4,
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: "50%",
                background: passed
                  ? "linear-gradient(135deg, #22C55E, #15803D)"
                  : "linear-gradient(135deg, #F59E0B, #D97706)",
                color: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 24px rgba(15, 23, 42, 0.2)",
                border: "4px solid #FEF08A",
              }}
            >
              <span style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 700 }}>
                {formatNumber(results.score)}%
              </span>
              <span style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>
                {passed ? t("questPassed") : t("keepExploring")}
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
              <div
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  background: "#FEF3C7",
                  border: "2px solid #F59E0B",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  color: "#78350F",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Sparkles size={16} color="#D97706" />
                {t("xpEarned", { points: formatNumber(results.pointsEarned), total: formatNumber(results.totalPoints) })}
              </div>

              {(results.newBadges?.length > 0 || results.newBadge) && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {(results.newBadges || [results.newBadge]).filter(Boolean).map((badge, i) => (
                    <div
                      key={i}
                      style={{
                        padding: "8px 14px",
                        borderRadius: 16,
                        background: "#DCFCE7",
                        border: "2px solid #16A34A",
                        color: "#14532D",
                        fontWeight: 800,
                        fontSize: 13.5,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <Award size={16} />
                      {t("newBadgeUnlocked", { icon: "", name: getBadgeName(badge) })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Review Answers Breakdown */}
        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
          {(Array.isArray(results.results) ? results.results : []).map((r, i) => {
            const isCorrect = r.userAnswer === r.correctIndex;
            const activeQ = activeQuiz.questions?.[i] || {};
            const displayQuestion = activeQ.question || r.question || "";
            const displayOptions = Array.isArray(activeQ.options) ? activeQ.options : Array.isArray(r.options) ? r.options : [];
            const displayExplanation = activeQ.explanation || r.explanation;

            return (
              <div
                key={i}
                style={{
                  padding: "12px 16px",
                  borderRadius: 16,
                  border: `2px solid ${isCorrect ? "#86EFAC" : "#FCA5A5"}`,
                  background: isCorrect ? "#F0FDF4" : "#FEF2F2",
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 14.5, color: "#0F172A", marginBottom: 4 }}>
                  {t("question")} {formatNumber(i + 1)}: {displayQuestion}
                </div>
                <div style={{ fontSize: 13.5, color: "#334155" }}>
                  {t("yourAnswer")} <strong>{displayOptions?.[r.userAnswer] ?? t("noAnswerSelected")}</strong>
                </div>
                {!isCorrect && (
                  <div style={{ fontSize: 13.5, color: "#15803D", marginTop: 2 }}>
                    {t("correctAnswer")} <strong>{displayOptions?.[r.correctIndex] ?? ""}</strong>
                  </div>
                )}
                {displayExplanation && (
                  <div style={{ fontSize: 13, color: "#475569", marginTop: 6, fontStyle: "italic" }}>
                    {displayExplanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
          <button
            type="button"
            className="game-btn game-btn-primary"
            onClick={() => {
              sfx.playClick();
              navigate("/dashboard");
            }}
          >
            <ArrowLeft size={16} />
            <span>{t("backToDashboard")}</span>
          </button>
        </div>
      </motion.div>
    );
  }

  // ==========================================
  // STORY-INTEGRATED QUESTION STAGE
  // ==========================================
  const q = activeQuiz.questions[currentIdx];
  const checked = checkedMap[currentIdx];
  const progressPercent = ((currentIdx + 1) / activeQuiz.questions.length) * 100;
  const allAnswered = !answers.includes(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Progress Bar */}
      <div className="storybook-panel" style={{ padding: "14px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "#0F766E" }}>
            {t("questionCounter", { current: formatNumber(currentIdx + 1), total: formatNumber(activeQuiz.questions.length) })}
          </span>
          <span style={{ fontSize: 13, fontWeight: 800, color: "#92400E" }}>
            {t("scoreToEarnBadge")}
          </span>
        </div>
        <div style={{ width: "100%", height: 12, background: "#E2E8F0", borderRadius: 999, overflow: "hidden" }}>
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            style={{ height: "100%", background: "linear-gradient(90deg, #14B8A6, #FACC15)", borderRadius: 999 }}
          />
        </div>
      </div>

      {/* Character Stage + Question Dialogue */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-around", flexWrap: "wrap", gap: 12, padding: "4px 12px" }}>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <ExplorerCharacter
            state={checked ? (checked.isCorrect ? "celebrating" : "thinking") : "idle"}
            size={125}
          />
          <CompanionCharacter
            state={checked ? (checked.isCorrect ? "cheering" : "oops") : "curious"}
            size={84}
          />
        </div>
        <ChallengeCharacter
          state={checked ? (checked.isCorrect ? "clapping" : "teasing") : "challenging"}
          size={125}
        />
      </div>

      <DialogueBox
        speaker={checked ? (checked.isCorrect ? "tara" : "pip") : "gloop"}
        characterState={checked ? (checked.isCorrect ? "celebrating" : "oops") : "challenging"}
        text={
          checked
            ? checked.isCorrect
              ? `${t("thatRightPrefix")} ${(language !== "en" ? q.explanation : "") || checked.translatedExplanations?.[language] || checked.explanation || t("youProtectedRightFallback")}`
              : `${t("goodTryPrefix")} ${t("tryAgainOptionFallback")}`
            : q.question
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 10 }}>
          {q.options.map((opt, i) => {
            const isPicked = answers[currentIdx] === i;
            const isRight = Boolean(checked && checked.isCorrect && isPicked);
            const isWrongPicked = Boolean(checked && isPicked && !checked.isCorrect);

            return (
              <button
                key={i}
                type="button"
                className="game-quiz-option"
                disabled={Boolean(checked?.isCorrect) || checking}
                onClick={() => handleSelectOption(i)}
                style={{
                  padding: "13px 16px",
                  borderRadius: 16,
                  border: `2.5px solid ${
                    isRight
                      ? "#16A34A"
                      : isWrongPicked
                      ? "#E11D48"
                      : isPicked
                      ? "#0284C7"
                      : "#CBD5E1"
                  }`,
                  background: isRight
                    ? "#DCFCE7"
                    : isWrongPicked
                    ? "#FFE4E6"
                    : isPicked
                    ? "#E0F2FE"
                    : "#FFFFFF",
                  color: "#0F172A",
                  fontWeight: 700,
                  fontSize: 14.5,
                  textAlign: "left",
                  cursor: checked?.isCorrect || checking ? "default" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                <span>{opt}</span>
                {isRight && <CheckCircle2 size={18} color="#16A34A" />}
                {isWrongPicked && <XCircle size={18} color="#E11D48" />}
              </button>
            );
          })}
        </div>

        {/* Error feedback banners */}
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

        {/* Navigation Buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, gap: 10, flexWrap: "wrap" }}>
          <button
            type="button"
            className="game-btn game-btn-ghost"
            disabled={currentIdx === 0}
            onClick={() => {
              sfx.playClick();
              setCurrentIdx((c) => c - 1);
            }}
          >
            {t("previous")}
          </button>

          {currentIdx < activeQuiz.questions.length - 1 ? (
            <button
              type="button"
              className="game-btn game-btn-primary"
              disabled={answers[currentIdx] === null}
              onClick={() => {
                sfx.playClick();
                setCurrentIdx((c) => c + 1);
              }}
            >
              <span>{t("next")}</span>
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              type="button"
              className="game-btn game-btn-gold"
              disabled={!allAnswered || submitting}
              onClick={handleSubmitAll}
            >
              <Sparkles size={18} />
              <span>{submitting ? t("submittingQuiz") : t("submitQuizBtn")}</span>
            </button>
          )}
        </div>
      </DialogueBox>
    </div>
  );
};

export default StoryQuizEngine;
