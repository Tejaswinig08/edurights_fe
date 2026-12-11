import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Volume2, RotateCcw, ChevronRight } from "lucide-react";
import toast from "react-hot-toast";
import { CharacterPortrait } from "../characters/CharacterStage";
import { CHARACTER_META } from "../../../data/characterMeta";
import { formatVoiceUnavailableMessage } from "../../../data/characterVoices";
import { getLocalizedCharacterMeta } from "../../../data/episodeTranslations";
import { useGameAudio } from "../../../context/GameAudioContext";
import { useLanguage } from "../../../context/LanguageContext";

const DialogueBox = ({
  speaker = "tara",
  characterState = "talking",
  text = "",
  audioUrl = null,
  paused = false,
  actionLabel,
  onNext,
  secondaryAction,
  children,
}) => {
  const reduced = useReducedMotion();
  const { language, t } = useLanguage();
  const { speak, stopSpeaking, getCharacterVoiceLabel, narrationEnabled, sfx } = useGameAudio();
  const [displayed, setDisplayed] = useState(reduced ? text : "");
  const [doneTyping, setDoneTyping] = useState(Boolean(reduced));
  const [voiceNotice, setVoiceNotice] = useState(null);
  const typedIdxRef = useRef(0);
  const pausedRef = useRef(paused);
  const tRef = useRef(t);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    tRef.current = t;
  }, [t]);

  const meta = getLocalizedCharacterMeta(speaker, language, CHARACTER_META[speaker] || CHARACTER_META.tara);
  const resolvedActionLabel = actionLabel || t("continueBtn");
  const rawVoiceStyle = getCharacterVoiceLabel ? getCharacterVoiceLabel(speaker, language) : "";
  const voiceStyle = language === "en" && rawVoiceStyle ? rawVoiceStyle : meta.role;
  const activeVoiceNotice = voiceNotice?.lang === language ? voiceNotice.message : "";

  useEffect(() => {
    typedIdxRef.current = 0;
    if (reduced) {
      setDisplayed(text);
      setDoneTyping(true);
    } else {
      setDisplayed("");
      setDoneTyping(false);
    }

    if (audioUrl) {
      sfx.playClip(audioUrl);
    } else if (narrationEnabled && !pausedRef.current) {
      speak(text, language, speaker, {
        onStarted: () => setVoiceNotice(null),
        onUnavailable: (info) => {
          setVoiceNotice({
            lang: language,
            message: formatVoiceUnavailableMessage(tRef.current, language, info?.targetLocale),
          });
        },
      });
    }

    return () => {
      stopSpeaking();
    };
  }, [text, speaker, reduced, audioUrl, narrationEnabled, language, speak, stopSpeaking, sfx]);

  useEffect(() => {
    if (paused) {
      stopSpeaking();
      return;
    }
    if (reduced || doneTyping) return;

    const timer = setInterval(() => {
      typedIdxRef.current += 2;
      if (typedIdxRef.current >= text.length) {
        setDisplayed(text);
        setDoneTyping(true);
        clearInterval(timer);
      } else {
        setDisplayed(text.slice(0, typedIdxRef.current));
      }
    }, 18);

    return () => clearInterval(timer);
  }, [paused, text, reduced, doneTyping, stopSpeaking]);

  const handleFastForward = () => {
    if (!doneTyping) {
      setDisplayed(text);
      setDoneTyping(true);
    }
  };

  return (
    <motion.div
      className="dialogue-box-card"
      initial={reduced ? {} : { opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      onClick={handleFastForward}
    >
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <CharacterPortrait character={speaker} state={characterState} size={68} />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
            <div
              className="dialogue-speaker-tag"
              style={{ background: meta.accent }}
            >
              <span>{meta.name}</span>
              <span style={{ opacity: 0.85, fontWeight: 500 }}>· {meta.role}</span>
            </div>

            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                className="hud-icon-btn"
                title={voiceStyle ? `${t("readAloudLabel")} (${meta.name} · ${voiceStyle})` : `${t("readAloudLabel")} (${meta.name})`}
                aria-label={voiceStyle ? `${t("readAloudLabel")} (${meta.name} · ${voiceStyle})` : `${t("readAloudLabel")} (${meta.name})`}
                onClick={(e) => {
                  e.stopPropagation();
                  sfx.playClick();
                  if (audioUrl) {
                    sfx.playClip(audioUrl);
                  } else {
                    speak(text, language, speaker, {
                      force: true,
                      onStarted: () => setVoiceNotice(null),
                      onUnavailable: (info) => {
                        const msg = formatVoiceUnavailableMessage(t, language, info?.targetLocale);
                        setVoiceNotice({ lang: language, message: msg });
                        toast.error(msg);
                      },
                    });
                  }
                }}
              >
                <Volume2 size={16} />
              </button>
              <button
                type="button"
                className="hud-icon-btn"
                title={t("replayLineLabel")}
                aria-label={t("replayLineLabel")}
                onClick={(e) => {
                  e.stopPropagation();
                  sfx.playClick();
                  typedIdxRef.current = 0;
                  setDisplayed(reduced ? text : "");
                  setDoneTyping(Boolean(reduced));
                  if (narrationEnabled && !paused) {
                    speak(text, language, speaker, {
                      onStarted: () => setVoiceNotice(null),
                      onUnavailable: (info) => {
                        const msg = formatVoiceUnavailableMessage(t, language, info?.targetLocale);
                        setVoiceNotice({ lang: language, message: msg });
                        toast.error(msg);
                      },
                    });
                  }
                }}
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          <p className="dialogue-text">{displayed}</p>

          {activeVoiceNotice && (
            <p
              role="status"
              style={{
                margin: "8px 0 0",
                padding: "8px 12px",
                borderRadius: 10,
                background: "#FEF3C7",
                border: "1.5px solid #F59E0B",
                color: "#92400E",
                fontSize: 13,
                fontWeight: 600,
                lineHeight: 1.45,
              }}
            >
              {activeVoiceNotice}
            </p>
          )}

          {children && (
            <div style={{ marginTop: 14 }} onClick={(e) => e.stopPropagation()}>
              {children}
            </div>
          )}

          {(onNext || secondaryAction) && (
            <div
              style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 14, flexWrap: "wrap" }}
              onClick={(e) => e.stopPropagation()}
            >
              {secondaryAction}
              {onNext && (
                <button
                  type="button"
                  className="game-btn game-btn-primary"
                  onClick={() => {
                    stopSpeaking();
                    sfx.playClick();
                    onNext();
                  }}
                >
                  <span>{resolvedActionLabel}</span>
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default DialogueBox;
