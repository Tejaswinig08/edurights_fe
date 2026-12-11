// Web Audio API Synthesizer + Multi-Character Voice Engine for EduRights Adventure Game
// Zero external audio asset dependencies; supports optional audio URLs when provided.
import {
  CHARACTER_VOICES,
  LOCALE_BY_LANG,
  hasVoiceForLanguage,
  selectVoiceForCharacter,
} from "../data/characterVoices";

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.musicEnabled = false;
    this.narrationEnabled = false;
    this.ambientInterval = null;
    this.currentClip = null;
    this.speechGenId = 0;
    this.cachedVoices = [];
    this.voiceListeners = new Set();

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      this._handleVoicesChanged = () => this.refreshVoices();
      this.refreshVoices();
      try {
        window.speechSynthesis.addEventListener("voiceschanged", this._handleVoicesChanged);
      } catch {
        // Older browsers only support onvoiceschanged
        window.speechSynthesis.onvoiceschanged = this._handleVoicesChanged;
      }
    }
  }

  refreshVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
    try {
      const list = window.speechSynthesis.getVoices();
      if (Array.isArray(list) && list.length > 0) {
        this.cachedVoices = list;
        this.voiceListeners.forEach((listener) => {
          try {
            listener(list);
          } catch {
            // ignore listener errors
          }
        });
      }
      return this.cachedVoices;
    } catch {
      return this.cachedVoices;
    }
  }

  subscribeVoicesChanged(listener) {
    if (typeof listener !== "function") return () => {};
    this.voiceListeners.add(listener);
    return () => {
      this.voiceListeners.delete(listener);
    };
  }

  getContext() {
    if (typeof window === "undefined") return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  playTone(freq, duration = 0.12, type = "sine", volume = 0.08, delay = 0) {
    if (!this.sfxEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore Web Audio restrictions/errors safely
    }
  }

  playClick() {
    this.playTone(540, 0.07, "triangle", 0.06);
  }

  playDialogue() {
    this.playTone(420 + Math.random() * 110, 0.05, "sine", 0.03);
  }

  playDiscover() {
    this.playTone(523.25, 0.12, "triangle", 0.08, 0);
    this.playTone(659.25, 0.12, "triangle", 0.08, 0.07);
    this.playTone(783.99, 0.22, "sine", 0.09, 0.14);
  }

  playCorrect() {
    this.playTone(523.25, 0.12, "triangle", 0.09, 0);
    this.playTone(659.25, 0.12, "triangle", 0.09, 0.09);
    this.playTone(783.99, 0.14, "triangle", 0.09, 0.18);
    this.playTone(1046.5, 0.3, "sine", 0.1, 0.27);
  }

  playWrong() {
    this.playTone(310, 0.14, "sawtooth", 0.04, 0);
    this.playTone(250, 0.22, "triangle", 0.05, 0.11);
  }

  playUnlock() {
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, "sine", 0.08, idx * 0.08);
    });
  }

  playVictory() {
    const fanfare = [
      [523.25, 0.12, 0],
      [659.25, 0.12, 0.11],
      [783.99, 0.12, 0.22],
      [1046.5, 0.38, 0.34],
      [783.99, 0.12, 0.56],
      [1046.5, 0.45, 0.68],
    ];
    fanfare.forEach(([f, d, t]) => this.playTone(f, d, "triangle", 0.1, t));
  }

  startAmbient() {
    this.stopAmbient();
    if (!this.musicEnabled) return;
    // Soft pentatonic chime ambience every few seconds
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880];
    let step = 0;
    const playSoftNote = () => {
      if (!this.musicEnabled) return;
      try {
        const ctx = this.getContext();
        if (!ctx) return;
        const freq = pentatonic[(step * 2 + 1) % pentatonic.length];
        step += 1;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.02, now + 0.3);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.3);
      } catch {
        // Ignore ambient synth errors safely
      }
    };
    playSoftNote();
    this.ambientInterval = setInterval(playSoftNote, 2600);
  }

  stopAmbient() {
    if (this.ambientInterval) {
      clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
  }

  playClip(url) {
    if (!url || typeof Audio === "undefined") return;
    this.stopClip();
    this.currentClip = new Audio(url);
    this.currentClip.volume = this.sfxEnabled ? 0.7 : 0;
    this.currentClip.play().catch(() => {});
  }

  stopClip() {
    if (this.currentClip) {
      this.currentClip.pause();
      this.currentClip = null;
    }
  }

  getAvailableVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
    try {
      const live = window.speechSynthesis.getVoices();
      if (Array.isArray(live) && live.length > 0) {
        this.cachedVoices = live;
      }
    } catch {
      // ignore
    }
    return this.cachedVoices;
  }

  waitForVoices(timeoutMs = 900) {
    const existing = this.getAvailableVoices();
    if (existing.length > 0 || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return Promise.resolve(existing);
    }

    return new Promise((resolve) => {
      let settled = false;
      const done = (voices) => {
        if (settled) return;
        settled = true;
        unsub();
        clearTimeout(timer);
        resolve(Array.isArray(voices) ? voices : this.getAvailableVoices());
      };

      const unsub = this.subscribeVoicesChanged((list) => {
        if (list.length > 0) done(list);
      });

      const timer = setTimeout(() => {
        done(this.getAvailableVoices());
      }, timeoutMs);
    });
  }

  hasVoiceForLanguage(lang = "en") {
    return hasVoiceForLanguage(lang, this.getAvailableVoices());
  }

  getCharacterVoiceInfo(characterId = "tara", lang = "en") {
    return selectVoiceForCharacter(characterId, lang, this.getAvailableVoices());
  }

  speak(text, lang = "en", onEnd, options = {}) {
    const opts = typeof options === "string" ? { characterId: options } : options || {};
    const { characterId = "tara", force = false, onStarted, onUnavailable } = opts;
    const targetLocale = LOCALE_BY_LANG[lang] || "en-US";

    if ((!this.narrationEnabled && !force) || !text) {
      return false;
    }

    const cleanText = String(text).replace(/\s+/g, " ").trim();
    if (!cleanText) return false;

    if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      onUnavailable?.({ reason: "unsupported", lang, targetLocale });
      if (onEnd) onEnd();
      return false;
    }

    const myGen = ++this.speechGenId;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore cancel errors
    }

    // Split long narrative lines into clean sentences (including Devanagari danda '।') so Chromium TTS never cuts off mid-sentence
    const rawChunks = cleanText.match(/[^.!?\u0964]+[.!?\u0964]*\s*/g) || [cleanText];
    const chunks = [];
    for (const piece of rawChunks) {
      const p = piece.trim();
      if (!p) continue;
      if (chunks.length > 0 && chunks[chunks.length - 1].length + p.length < 150) {
        chunks[chunks.length - 1] += " " + p;
      } else {
        chunks.push(p);
      }
    }

    const runWithVoices = (voices) => {
      if (myGen !== this.speechGenId) return false;

      const selection = selectVoiceForCharacter(characterId, lang, voices);
      if (!selection.available || !selection.voice) {
        onUnavailable?.({
          reason: selection.reason,
          lang,
          targetLocale: selection.targetLocale || targetLocale,
        });
        if (onEnd) onEnd();
        return false;
      }

      const charProfile = CHARACTER_VOICES[characterId] || selection.profile || CHARACTER_VOICES.tara;
      const selectedVoice = selection.voice;
      const resolvedLocale = selectedVoice.lang || targetLocale;

      onStarted?.();

      const speakChunkAt = (index) => {
        if (myGen !== this.speechGenId) return;
        if (index >= chunks.length) {
          if (onEnd) onEnd();
          return;
        }

        try {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
          const utter = new SpeechSynthesisUtterance(chunks[index]);
          utter.voice = selectedVoice;
          utter.lang = resolvedLocale;
          utter.pitch = charProfile.pitch ?? 1.05;
          utter.rate = charProfile.rate ?? 1.0;

          utter.onend = () => {
            if (myGen !== this.speechGenId) return;
            speakChunkAt(index + 1);
          };
          utter.onerror = () => {
            if (myGen !== this.speechGenId) return;
            if (onEnd) onEnd();
          };
          window.speechSynthesis.speak(utter);
        } catch {
          if (onEnd) onEnd();
        }
      };

      speakChunkAt(0);
      return true;
    };

    const currentVoices = this.getAvailableVoices();
    if (currentVoices.length > 0) {
      return runWithVoices(currentVoices);
    }

    // Voices load asynchronously on many browsers (voiceschanged); wait briefly before deciding
    this.waitForVoices(900).then((loadedVoices) => {
      runWithVoices(loadedVoices);
    });
    return "pending";
  }

  stopSpeaking() {
    this.speechGenId += 1;
    this.stopClip();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }
}

export const soundEngine = new SoundEngine();
export default soundEngine;
