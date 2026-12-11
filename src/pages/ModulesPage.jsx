import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Lock, CheckCircle2, Play, Sparkles, Compass } from "lucide-react";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";
import { useGameAudio } from "../context/GameAudioContext";
import WorldBackdrop3D from "../components/game/environments/WorldBackdrop3D";
import RealmLandmark from "../components/game/environments/RealmIllustrations";
import GameHUD from "../components/game/ui/GameHUD";
import ExplorerCharacter from "../components/game/characters/ExplorerCharacter";
import CompanionCharacter from "../components/game/characters/CompanionCharacter";
import { getRealmForModule } from "../data/realmConfig";

const ModulesPage = () => {
  const { t, language, getModuleTitle, getModuleDescription, formatNumber } = useLanguage();
  const { sfx } = useGameAudio();
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  const [modules, setModules] = useState([]);
  const [stats, setStats] = useState({ points: 0, level: 1, badges: [] });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      setLoadError(false);
      const [modulesRes, progressRes] = await Promise.all([
        api.get("/modules").catch(() => null),
        api.get("/modules/progress/summary").catch(() => null),
      ]);
      if (!modulesRes?.data?.success) {
        setLoadError(true);
      } else {
        setModules(modulesRes.data.modules || []);
      }
      if (progressRes?.data?.success) setStats(progressRes.data.stats);
    } catch (err) {
      console.error("Failed to load adventure journal", err);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <WorldBackdrop3D biome="world" className="game-shell">
      <GameHUD stats={stats} />

      <main className="world-map-stage">
        <div className="world-welcome-banner">
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "flex-end", marginTop: -8, marginBottom: -8 }}>
              <ExplorerCharacter state="pointing" size={76} />
              <CompanionCharacter state="curious" size={52} />
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#0F766E", textTransform: "uppercase", letterSpacing: 0.7 }}>
                {t("adventureJournal")}
              </div>
              <h1 style={{ margin: 0, fontSize: 26, color: "#064E3B" }}>{t("allLearningQuests")}</h1>
            </div>
          </div>
          <button
            type="button"
            className="game-btn game-btn-primary"
            onClick={() => navigate("/dashboard")}
          >
            <Compass size={17} /> {t("viewWorldMap")}
          </button>
        </div>

        {loading ? (
          <div className="storybook-panel" style={{ padding: 32, textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>{t("loadingModules")}</p>
          </div>
        ) : loadError ? (
          <div className="storybook-panel" style={{ padding: 32, textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#B91C1C", marginBottom: 14 }}>
              {t("loadDataErrorMsg")}
            </p>
            <button type="button" className="game-btn game-btn-primary" onClick={fetchData}>
              {t("retryBtn")}
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
            {modules.map((mod, idx) => {
              const realm = getRealmForModule(mod, idx);
              const isLocked = stats.level < mod.requiredLevel;
              const isCompleted = Boolean(mod.userProgress?.completed);
              const realmTitle = realm.realmName[language] || realm.realmName.en;

              return (
                <motion.div
                  key={mod._id || mod.slug}
                  whileHover={reduced || isLocked ? {} : { y: -5 }}
                  className="storybook-panel"
                  style={{
                    padding: 22,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14,
                    opacity: isLocked ? 0.8 : 1,
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                      <RealmLandmark realmId={realm.realmId} locked={isLocked} completed={isCompleted} size={96} />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                        <span className="hud-xp-chip">+{formatNumber(mod.pointsReward)} XP</span>
                        <span style={{ fontSize: 12, fontWeight: 800, color: "#64748B" }}>
                          {t("levelReqShort", { level: formatNumber(mod.requiredLevel) })}
                        </span>
                        {isCompleted && (
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 800, color: "#15803D", background: "#DCFCE7", padding: "4px 10px", borderRadius: 999 }}>
                            <CheckCircle2 size={13} /> {formatNumber(mod.userProgress?.quizScore)}%
                          </span>
                        )}
                      </div>
                    </div>

                    <div style={{ fontSize: 12, fontWeight: 800, color: "#0F766E", marginTop: 8 }}>{realmTitle}</div>
                    <h2 style={{ margin: "2px 0 6px", fontSize: 21, color: "#0F172A" }}>{getModuleTitle(mod)}</h2>
                    <p style={{ margin: 0, fontSize: 14, color: "#475569", lineHeight: 1.5 }}>
                      {getModuleDescription(mod)}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={isLocked}
                    className={`game-btn ${isLocked ? "game-btn-ghost" : isCompleted ? "game-btn-gold" : "game-btn-primary"}`}
                    onClick={() => {
                      sfx.playDiscover();
                      navigate(`/modules/${mod.slug}`);
                    }}
                  >
                    {isLocked ? (
                      <>
                        <Lock size={16} /> {t("badgeLocked")} ({t("lockedLevelShort", { level: formatNumber(mod.requiredLevel) })})
                      </>
                    ) : isCompleted ? (
                      <>
                        <Sparkles size={16} /> {t("replayEpisodeBtn")}
                      </>
                    ) : mod.userProgress?.hasCheckpoint ? (
                      <>
                        <Play size={16} /> {t("resumeEpisodeBtn")}
                      </>
                    ) : (
                      <>
                        <Play size={16} /> {t("startQuest")}
                      </>
                    )}
                  </button>
                </motion.div>
              );
            })}
            {modules.length === 0 && <p className="empty-state">{t("noModulesAvailable")}</p>}
          </div>
        )}
      </main>
    </WorldBackdrop3D>
  );
};

export default ModulesPage;
