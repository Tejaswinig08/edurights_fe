import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Compass,
  BookOpen,
  Library,
  Shield,
  LogOut,
  Volume2,
  VolumeX,
  Music,
  MessageSquareText,
  Award,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import { useGameAudio } from "../../../context/GameAudioContext";
import { formatVoiceUnavailableMessage } from "../../../data/characterVoices";
import LanguageSelector from "../../LanguageSelector";
import ProfileModal from "../../ProfileModal";
import { CharacterPortrait } from "../characters/CharacterStage";

const LEVEL_THRESHOLDS = [0, 100, 200, 325, 450];

const GameHUD = ({ stats, onOpenProfile, onOpenAchievements }) => {
  const { user, logout } = useAuth();
  const { language, t, formatNumber } = useLanguage();
  const {
    sfxEnabled,
    musicEnabled,
    narrationEnabled,
    hasVoiceForLanguage,
    toggleSfx,
    toggleMusic,
    toggleNarration,
    sfx,
  } = useGameAudio();
  const navigate = useNavigate();
  const [internalProfileOpen, setInternalProfileOpen] = useState(false);

  const points = stats?.points ?? user?.points ?? 0;
  const level = stats?.level ?? user?.level ?? 1;
  const badgesCount = stats?.badges?.length ?? user?.badges?.length ?? 0;

  const currMin = LEVEL_THRESHOLDS[level - 1] ?? 0;
  const nextMin = LEVEL_THRESHOLDS[level] ?? null;
  const pct = nextMin ? Math.min(100, Math.max(0, ((points - currMin) / (nextMin - currMin)) * 100)) : 100;

  const handleLogout = async () => {
    sfx.playClick();
    try {
      await logout();
      toast.success(t("loggedOutSuccess"));
      navigate("/login");
    } catch {
      toast.error(t("logoutFailed"));
    }
  };

  return (
    <>
      <header className="game-hud">
        <Link to="/dashboard" className="hud-brand" onClick={() => sfx.playClick()}>
          <div className="hud-brand-emblem">
            <Compass size={22} />
          </div>
          <span className="hud-brand-text">{t("appName")}</span>
        </Link>

        <nav className="hud-nav" aria-label="Game navigation">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) => `hud-nav-link ${isActive ? "active" : ""}`}
            onClick={() => sfx.playClick()}
          >
            <Compass size={17} />
            <span>{t("navWorldMap")}</span>
          </NavLink>

          <NavLink
            to="/modules"
            className={({ isActive }) => `hud-nav-link ${isActive ? "active" : ""}`}
            onClick={() => sfx.playClick()}
          >
            <BookOpen size={17} />
            <span>{t("navModules")}</span>
          </NavLink>

          <NavLink
            to="/knowledge"
            className={({ isActive }) => `hud-nav-link ${isActive ? "active" : ""}`}
            onClick={() => sfx.playClick()}
          >
            <Library size={17} />
            <span>{t("navKnowledge")}</span>
          </NavLink>

          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              className="hud-nav-link admin-link"
              onClick={() => sfx.playClick()}
            >
              <Shield size={16} />
              <span>{t("navCommand")}</span>
            </NavLink>
          )}
        </nav>

        <div className="hud-right">
          {/* Audio & Narration Toggles */}
          <div className="hud-audio-group" role="group" aria-label="Audio controls">
            <button
              type="button"
              className={`hud-icon-btn ${sfxEnabled ? "active" : ""}`}
              onClick={toggleSfx}
              title={sfxEnabled ? t("soundEffectsOn") : t("soundEffectsMuted")}
              aria-label={sfxEnabled ? t("soundEffectsOn") : t("soundEffectsMuted")}
            >
              {sfxEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
            <button
              type="button"
              className={`hud-icon-btn ${musicEnabled ? "active" : ""}`}
              onClick={toggleMusic}
              title={musicEnabled ? t("ambientChimesOn") : t("ambientChimesOff")}
              aria-label={musicEnabled ? t("ambientChimesOn") : t("ambientChimesOff")}
            >
              <Music size={16} />
            </button>
            <button
              type="button"
              className={`hud-icon-btn ${narrationEnabled ? "active" : ""}`}
              onClick={() => {
                const enabling = !narrationEnabled;
                toggleNarration();
                if (!enabling) return;
                if (sfx.getAvailableVoices().length > 0) {
                  if (!hasVoiceForLanguage(language)) {
                    toast.error(formatVoiceUnavailableMessage(t, language));
                  }
                } else if (typeof sfx.waitForVoices === "function") {
                  sfx.waitForVoices(900).then(() => {
                    if (!sfx.hasVoiceForLanguage(language)) {
                      toast.error(formatVoiceUnavailableMessage(t, language));
                    }
                  });
                }
              }}
              title={narrationEnabled ? t("voiceNarrationOn") : t("voiceNarrationOff")}
              aria-label={narrationEnabled ? t("voiceNarrationOn") : t("voiceNarrationOff")}
            >
              <MessageSquareText size={16} />
            </button>
          </div>

          <LanguageSelector />

          {/* Badges / Trophy Button */}
          {onOpenAchievements && (
            <button
              type="button"
              className="game-btn game-btn-gold"
              style={{ padding: "6px 12px", fontSize: 13, borderRadius: 999 }}
              onClick={() => {
                sfx.playClick();
                onOpenAchievements();
              }}
              title={t("yourBadges")}
            >
              <Award size={15} />
              <span>{formatNumber(badgesCount)}</span>
            </button>
          )}

          {/* Player Pill */}
          <div
            className="hud-player-pill"
            role="button"
            tabIndex={0}
            onClick={() => {
              sfx.playClick();
              if (onOpenProfile) onOpenProfile();
              else setInternalProfileOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                if (onOpenProfile) onOpenProfile();
                else setInternalProfileOpen(true);
              }
            }}
            title={t("explorerProfile")}
          >
            <CharacterPortrait character="tara" state="idle" size={34} />
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#451A03" }}>
                {user?.name || t("levelExplorer")}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: "#92400E" }}>
                  {t("lockedLevelShort", { level: formatNumber(level) })}
                </span>
                <div style={{ width: 46, height: 6, background: "#FDE68A", borderRadius: 999, overflow: "hidden" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: "#16A34A" }} />
                </div>
              </div>
            </div>
            <span className="hud-xp-chip">{formatNumber(points)} XP</span>
          </div>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={handleLogout}
            title={t("logout")}
            aria-label="Logout"
            style={{ background: "#FEE2E2", color: "#B91C1C" }}
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {!onOpenProfile && (
        <ProfileModal
          isOpen={internalProfileOpen}
          onClose={() => setInternalProfileOpen(false)}
        />
      )}
    </>
  );
};

export default GameHUD;
