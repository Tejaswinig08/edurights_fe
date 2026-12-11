import { createContext, useContext, useState, useEffect, useCallback } from "react";
import soundEngine from "../utils/soundEngine";

const GameAudioContext = createContext(null);

export const GameAudioProvider = ({ children }) => {
  const [sfxEnabled, setSfxEnabled] = useState(() => {
    const saved = localStorage.getItem("edurights-sfx");
    return saved === null ? true : saved === "true";
  });

  const [musicEnabled, setMusicEnabled] = useState(() => {
    return localStorage.getItem("edurights-music") === "true";
  });

  const [narrationEnabled, setNarrationEnabled] = useState(() => {
    return localStorage.getItem("edurights-narration") === "true";
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voicesVersion, setVoicesVersion] = useState(0);
  const [unavailableVoice, setUnavailableVoice] = useState(null);

  useEffect(() => {
    return soundEngine.subscribeVoicesChanged(() => {
      setVoicesVersion((v) => v + 1);
    });
  }, []);

  useEffect(() => {
    soundEngine.sfxEnabled = sfxEnabled;
    localStorage.setItem("edurights-sfx", String(sfxEnabled));
  }, [sfxEnabled]);

  useEffect(() => {
    soundEngine.musicEnabled = musicEnabled;
    localStorage.setItem("edurights-music", String(musicEnabled));
    if (musicEnabled) {
      soundEngine.startAmbient();
    } else {
      soundEngine.stopAmbient();
    }
    return () => soundEngine.stopAmbient();
  }, [musicEnabled]);

  useEffect(() => {
    soundEngine.narrationEnabled = narrationEnabled;
    localStorage.setItem("edurights-narration", String(narrationEnabled));
    if (!narrationEnabled) {
      soundEngine.stopSpeaking();
      setIsSpeaking(false);
    }
  }, [narrationEnabled]);

  useEffect(() => () => soundEngine.stopSpeaking(), []);

  const clearUnavailableVoice = useCallback(() => {
    setUnavailableVoice(null);
  }, []);

  const hasVoiceForLanguage = useCallback(
    (lang = "en") => voicesVersion >= 0 && soundEngine.hasVoiceForLanguage(lang),
    [voicesVersion]
  );

  const speak = useCallback(
    (text, lang = "en", characterId = "tara", options = {}) => {
      const force = Boolean(options?.force);
      if (!narrationEnabled && !force) return false;

      const result = soundEngine.speak(
        text,
        lang,
        () => {
          setIsSpeaking(false);
          options?.onEnd?.();
        },
        {
          characterId,
          force,
          onStarted: () => {
            setUnavailableVoice(null);
            setIsSpeaking(true);
            options?.onStarted?.();
          },
          onUnavailable: (info) => {
            setIsSpeaking(false);
            setUnavailableVoice(info);
            options?.onUnavailable?.(info);
          },
        }
      );

      if (result === false) {
        setIsSpeaking(false);
      }
      return result;
    },
    [narrationEnabled]
  );

  const stopSpeaking = useCallback(() => {
    soundEngine.stopSpeaking();
    setIsSpeaking(false);
  }, []);

  const getCharacterVoiceLabel = useCallback(
    (characterId = "tara", lang = "en") => {
      if (voicesVersion < 0) return "";
      const info = soundEngine.getCharacterVoiceInfo(characterId, lang);
      return info?.profile?.voiceLabel || "";
    },
    [voicesVersion]
  );

  const toggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    if (next) {
      soundEngine.sfxEnabled = true;
      soundEngine.playClick();
    }
  };

  const toggleMusic = () => {
    setMusicEnabled((prev) => !prev);
  };

  const toggleNarration = () => {
    setNarrationEnabled((prev) => !prev);
  };

  return (
    <GameAudioContext.Provider
      value={{
        sfxEnabled,
        musicEnabled,
        narrationEnabled,
        isSpeaking,
        unavailableVoice,
        clearUnavailableVoice,
        hasVoiceForLanguage,
        toggleSfx,
        toggleMusic,
        toggleNarration,
        speak,
        stopSpeaking,
        getCharacterVoiceLabel,
        sfx: soundEngine,
      }}
    >
      {children}
    </GameAudioContext.Provider>
  );
};

export const useGameAudio = () => {
  const ctx = useContext(GameAudioContext);
  if (!ctx) {
    throw new Error("useGameAudio must be used within GameAudioProvider");
  }
  return ctx;
};
