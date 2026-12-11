import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import {
  CHARACTER_VOICES,
  LOCALE_BY_LANG,
  hasVoiceForLanguage,
  selectVoiceForCharacter,
} from "../data/characterVoices";
import soundEngine from "../utils/soundEngine";
import { LanguageProvider, useLanguage } from "../context/LanguageContext";
import { GameAudioProvider } from "../context/GameAudioContext";
import LanguageSelector from "../components/LanguageSelector";
import DialogueBox from "../components/game/ui/DialogueBox";
import GameHUD from "../components/game/ui/GameHUD";
import KnowledgeArticlePage from "../pages/KnowledgeArticlePage";

const mockApiGet = vi.fn();
const mockToastError = vi.fn();
const mockToastSuccess = vi.fn();

vi.mock("../api/axios", () => ({
  default: {
    get: (...args) => mockApiGet(...args),
  },
  getStoredAccessToken: () => null,
}));

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    user: { _id: "u1", name: "Tara", role: "student", level: 2, points: 120, badges: [] },
    isAuthenticated: false,
    logout: vi.fn(),
  }),
}));

vi.mock("react-hot-toast", () => ({
  default: {
    error: (...args) => mockToastError(...args),
    success: (...args) => mockToastSuccess(...args),
  },
}));

const MOCK_VOICES = {
  enUS: { name: "Microsoft Zira - English (United States)", lang: "en-US" },
  enIN: { name: "Microsoft Neerja - English (India)", lang: "en-IN" },
  hiSwara: { name: "Microsoft Swara Online - Hindi (India)", lang: "hi-IN" },
  hiMadhur: { name: "Microsoft Madhur Online - Hindi (India)", lang: "hi-IN" },
  mrAarohi: { name: "Microsoft Aarohi Online - Marathi (India)", lang: "mr-IN" },
  mrManohar: { name: "Microsoft Manohar Online - Marathi (India)", lang: "mr-IN" },
  esES: { name: "Microsoft Helena - Spanish (Spain)", lang: "es-ES" },
};

const ALL_VOICES = [
  MOCK_VOICES.enUS,
  MOCK_VOICES.enIN,
  MOCK_VOICES.hiSwara,
  MOCK_VOICES.hiMadhur,
  MOCK_VOICES.mrAarohi,
  MOCK_VOICES.mrManohar,
  MOCK_VOICES.esES,
];

const SAMPLE_LINES = {
  en: "Every child has a right to education.",
  hi: "हर बच्चे को शिक्षा का अधिकार है।",
  mr: "प्रत्येक मुलाला शिक्षणाचा अधिकार आहे.",
  es: "Todo niño tiene derecho a la educación.",
};

const READ_ALOUD_PATTERN = /Read aloud|ज़ोर से पढ़ें|वाचून दाखवा|Leer en voz alta/i;
const STOP_READING_PATTERN = /Stop reading|पढ़ना रोकें|वाचन थांबवा|Detener lectura/i;

class MockUtterance {
  constructor(text) {
    this.text = text;
    this.lang = "";
    this.voice = null;
    this.pitch = 1;
    this.rate = 1;
    this.onend = null;
    this.onerror = null;
  }
}

const DialogueStageHarness = () => {
  const { language } = useLanguage();
  return (
    <div>
      <LanguageSelector />
      <DialogueBox speaker="tara" text={SAMPLE_LINES[language] || SAMPLE_LINES.en} />
    </div>
  );
};

describe("Hindi and Marathi voice selection and TTS playback", () => {
  let spokenUtterances = [];
  let activeVoices = [];

  beforeEach(() => {
    vi.clearAllMocks();
    spokenUtterances = [];
    activeVoices = ALL_VOICES;

    globalThis.SpeechSynthesisUtterance = MockUtterance;
    soundEngine.cachedVoices = [];
    soundEngine.narrationEnabled = false;
    soundEngine.stopSpeaking();

    window.speechSynthesis.getVoices = vi.fn(() => activeVoices);
    window.speechSynthesis.cancel = vi.fn();
    window.speechSynthesis.paused = false;
    window.speechSynthesis.resume = vi.fn();
    window.speechSynthesis.speak = vi.fn((utter) => {
      spokenUtterances.push(utter);
    });
  });

  afterEach(() => {
    soundEngine.stopSpeaking();
    vi.useRealTimers();
  });

  it("maps exact locales and chooses language-matching voices without cross-language fallback", () => {
    expect(LOCALE_BY_LANG).toEqual({
      en: "en-IN",
      hi: "hi-IN",
      mr: "mr-IN",
      es: "es-ES",
    });

    const hiTara = selectVoiceForCharacter("tara", "hi", ALL_VOICES);
    const mrTara = selectVoiceForCharacter("tara", "mr", ALL_VOICES);
    const esTara = selectVoiceForCharacter("tara", "es", ALL_VOICES);
    const enTara = selectVoiceForCharacter("tara", "en", ALL_VOICES);

    expect(hiTara.available).toBe(true);
    expect(hiTara.voice.lang).toBe("hi-IN");
    expect(mrTara.available).toBe(true);
    expect(mrTara.voice.lang).toBe("mr-IN");
    expect(esTara.available).toBe(true);
    expect(esTara.voice.lang).toBe("es-ES");
    expect(enTara.available).toBe(true);
    expect(enTara.voice.lang.startsWith("en")).toBe(true);

    // Distinct character slots when multiple regional voices exist
    const mrPip = selectVoiceForCharacter("pip", "mr", ALL_VOICES);
    expect(mrPip.available).toBe(true);
    expect(mrPip.voice.lang).toBe("mr-IN");
    expect(CHARACTER_VOICES.tara.voiceSlot).not.toBe(CHARACTER_VOICES.pip.voiceSlot);

    // Hindi missing (English + Marathi present): never fall back to English
    const enAndMrOnly = [MOCK_VOICES.enUS, MOCK_VOICES.mrAarohi];
    const missingHi = selectVoiceForCharacter("tara", "hi", enAndMrOnly);
    expect(missingHi.available).toBe(false);
    expect(missingHi.voice).toBeNull();
    expect(missingHi.targetLocale).toBe("hi-IN");
    expect(hasVoiceForLanguage("hi", enAndMrOnly)).toBe(false);

    // Marathi missing (English + Hindi present): never fall back to Hindi or English
    const enAndHiOnly = [MOCK_VOICES.enUS, MOCK_VOICES.hiSwara];
    const missingMr = selectVoiceForCharacter("tara", "mr", enAndHiOnly);
    expect(missingMr.available).toBe(false);
    expect(missingMr.voice).toBeNull();
    expect(missingMr.targetLocale).toBe("mr-IN");
    expect(hasVoiceForLanguage("mr", enAndHiOnly)).toBe(false);
  });

  it("speaks Hindi (hi-IN) and Marathi (mr-IN) with exact voice and locale metadata", () => {
    const onStartedHi = vi.fn();
    const startedHi = soundEngine.speak(SAMPLE_LINES.hi, "hi", undefined, {
      characterId: "tara",
      force: true,
      onStarted: onStartedHi,
    });

    expect(startedHi).toBe(true);
    expect(onStartedHi).toHaveBeenCalledTimes(1);
    expect(spokenUtterances).toHaveLength(1);
    expect(spokenUtterances[0].text).toBe(SAMPLE_LINES.hi);
    expect(spokenUtterances[0].lang).toBe("hi-IN");
    expect(spokenUtterances[0].voice.lang).toBe("hi-IN");

    const onStartedMr = vi.fn();
    const startedMr = soundEngine.speak(SAMPLE_LINES.mr, "mr", undefined, {
      characterId: "pip",
      force: true,
      onStarted: onStartedMr,
    });

    expect(startedMr).toBe(true);
    expect(onStartedMr).toHaveBeenCalledTimes(1);
    expect(spokenUtterances).toHaveLength(2);
    expect(spokenUtterances[1].text).toBe(SAMPLE_LINES.mr);
    expect(spokenUtterances[1].lang).toBe("mr-IN");
    expect(spokenUtterances[1].voice.lang).toBe("mr-IN");
  });

  it("awaits asynchronous voiceschanged loading before deciding Hindi or Marathi availability", async () => {
    activeVoices = [];
    const onStarted = vi.fn();
    const onUnavailable = vi.fn();

    const status = soundEngine.speak(SAMPLE_LINES.mr, "mr", undefined, {
      characterId: "tara",
      force: true,
      onStarted,
      onUnavailable,
    });

    expect(status).toBe("pending");
    expect(spokenUtterances).toHaveLength(0);

    activeVoices = [MOCK_VOICES.enUS, MOCK_VOICES.mrAarohi];
    soundEngine.refreshVoices();

    await waitFor(() => {
      expect(onStarted).toHaveBeenCalledTimes(1);
    });

    expect(onUnavailable).not.toHaveBeenCalled();
    expect(spokenUtterances).toHaveLength(1);
    expect(spokenUtterances[0].lang).toBe("mr-IN");
    expect(spokenUtterances[0].voice).toEqual(MOCK_VOICES.mrAarohi);
  });

  it("never falls back to English speech when only en-US voices are installed, and cancels rapid clicks cleanly", () => {
    activeVoices = [MOCK_VOICES.enUS];
    const onUnavailableHi = vi.fn();
    const onUnavailableMr = vi.fn();
    const onEndHi = vi.fn();

    const hiStarted = soundEngine.speak(SAMPLE_LINES.hi, "hi", onEndHi, {
      force: true,
      onUnavailable: onUnavailableHi,
    });
    expect(hiStarted).toBe(false);
    expect(onUnavailableHi).toHaveBeenCalledWith({
      reason: "voice_unavailable_for_language",
      lang: "hi",
      targetLocale: "hi-IN",
    });
    expect(onEndHi).toHaveBeenCalledTimes(1);
    expect(spokenUtterances).toHaveLength(0);

    const mrStarted = soundEngine.speak(SAMPLE_LINES.mr, "mr", undefined, {
      force: true,
      onUnavailable: onUnavailableMr,
    });
    expect(mrStarted).toBe(false);
    expect(onUnavailableMr).toHaveBeenCalledWith({
      reason: "voice_unavailable_for_language",
      lang: "mr",
      targetLocale: "mr-IN",
    });
    expect(spokenUtterances).toHaveLength(0);

    // Rapid multiple clicks in English cancel prior speech with zero overlap
    const firstOnEnd = vi.fn();
    const secondOnEnd = vi.fn();
    soundEngine.speak("First line.", "en", firstOnEnd, { force: true });
    soundEngine.speak("Second line.", "en", secondOnEnd, { force: true });

    expect(window.speechSynthesis.cancel).toHaveBeenCalled();
    expect(spokenUtterances).toHaveLength(2);

    // Simulated stale onend from cancelled utterance must not trigger firstOnEnd after superseded
    spokenUtterances[0].onend?.();
    expect(firstOnEnd).not.toHaveBeenCalled();

    spokenUtterances[1].onend?.();
    expect(secondOnEnd).toHaveBeenCalledTimes(1);
  });

  it("switches language live (en -> hi -> mr -> hi) without reload, updates TTS voice, and persists language across remount", () => {
    const view = render(
      <LanguageProvider>
        <GameAudioProvider>
          <DialogueStageHarness />
        </GameAudioProvider>
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: READ_ALOUD_PATTERN }));
    expect(spokenUtterances.at(-1).lang).toBe("en-IN");

    fireEvent.click(screen.getByRole("button", { name: "हिंदी" }));
    expect(screen.getByText(SAMPLE_LINES.hi)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: READ_ALOUD_PATTERN }));
    expect(spokenUtterances.at(-1).lang).toBe("hi-IN");
    expect(spokenUtterances.at(-1).text).toBe(SAMPLE_LINES.hi);

    fireEvent.click(screen.getByRole("button", { name: "मराठी" }));
    expect(screen.getByText(SAMPLE_LINES.mr)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: READ_ALOUD_PATTERN }));
    expect(spokenUtterances.at(-1).lang).toBe("mr-IN");
    expect(spokenUtterances.at(-1).text).toBe(SAMPLE_LINES.mr);

    fireEvent.click(screen.getByRole("button", { name: "हिंदी" }));
    expect(localStorage.getItem("edurights-language")).toBe("hi");
    fireEvent.click(screen.getByRole("button", { name: READ_ALOUD_PATTERN }));
    expect(spokenUtterances.at(-1).lang).toBe("hi-IN");

    // Simulate page refresh (unmount & fresh mount) preserving Hindi language
    view.unmount();
    render(
      <LanguageProvider>
        <GameAudioProvider>
          <DialogueStageHarness />
        </GameAudioProvider>
      </LanguageProvider>
    );
    expect(screen.getByText(SAMPLE_LINES.hi)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: READ_ALOUD_PATTERN }));
    expect(spokenUtterances.at(-1).lang).toBe("hi-IN");
  });

  it("displays clear Hindi/Marathi missing-voice warnings in DialogueBox and GameHUD without English fallback", () => {
    activeVoices = [MOCK_VOICES.enUS];

    render(
      <MemoryRouter>
        <LanguageProvider>
          <GameAudioProvider>
            <GameHUD />
            <DialogueStageHarness />
          </GameAudioProvider>
        </LanguageProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getAllByRole("button", { name: "हिंदी" })[0]);
    expect(screen.getByText(SAMPLE_LINES.hi)).toBeInTheDocument();

    // Toggling narration ON in HUD alerts clearly when hi-IN voice is unavailable
    fireEvent.click(screen.getByRole("button", { name: /आवाज़ कथन बंद/i }));
    expect(mockToastError).toHaveBeenCalledWith(expect.stringContaining("hi-IN"));
    expect(spokenUtterances).toHaveLength(0);

    // Manual Read Aloud in DialogueBox displays localized status notice without English TTS fallback
    fireEvent.click(screen.getByRole("button", { name: READ_ALOUD_PATTERN }));
    expect(screen.getByRole("status")).toHaveTextContent(/hi-IN/);
    expect(spokenUtterances).toHaveLength(0);

    // Switching to Marathi shows Marathi unavailable notice cleanly and keeps Marathi text intact
    fireEvent.click(screen.getAllByRole("button", { name: "मराठी" })[0]);
    expect(screen.getByText(SAMPLE_LINES.mr)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: READ_ALOUD_PATTERN }));
    expect(screen.getByRole("status")).toHaveTextContent(/mr-IN/);
    expect(spokenUtterances).toHaveLength(0);

    // Switching back to English clears the missing-voice banner and plays English normally
    fireEvent.click(screen.getAllByRole("button", { name: "English" })[0]);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("supports Read Aloud and Stop Reading in KnowledgeArticlePage using selected language voice", async () => {
    mockApiGet.mockResolvedValue({
      data: {
        success: true,
        article: {
          _id: "a1",
          title: "Right to Education",
          category: "article",
          content: "Children ages 6 to 14 have the right to free education.",
          source: "RTE Act",
        },
      },
    });

    render(
      <MemoryRouter initialEntries={["/knowledge/a1"]}>
        <LanguageProvider>
          <GameAudioProvider>
            <Routes>
              <Route path="/knowledge/:id" element={<KnowledgeArticlePage />} />
            </Routes>
          </GameAudioProvider>
        </LanguageProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText("Right to Education")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "मराठी" }));
    const readBtn = await screen.findByRole("button", { name: READ_ALOUD_PATTERN });
    fireEvent.click(readBtn);

    expect(spokenUtterances).toHaveLength(1);
    expect(spokenUtterances[0].lang).toBe("mr-IN");
    expect(spokenUtterances[0].text).toContain("Right to Education");

    const stopBtn = screen.getByRole("button", { name: STOP_READING_PATTERN });
    fireEvent.click(stopBtn);
    expect(window.speechSynthesis.cancel).toHaveBeenCalled();
  });
});
