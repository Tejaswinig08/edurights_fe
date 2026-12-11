import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Lock,
  CheckCircle2,
  Sparkles,
  Play,
  Award,
  MessageSquarePlus,
  BookOpen,
  X,
  Compass,
} from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useGameAudio } from "../context/GameAudioContext";
import WorldBackdrop3D from "../components/game/environments/WorldBackdrop3D";
import RealmLandmark from "../components/game/environments/RealmIllustrations";
import GameHUD from "../components/game/ui/GameHUD";
import ExplorerCharacter from "../components/game/characters/ExplorerCharacter";
import CompanionCharacter from "../components/game/characters/CompanionCharacter";
import TrophyChestModal from "../components/game/ui/TrophyChestModal";
import FeedbackModal from "../components/FeedbackModal";
import ProfileModal from "../components/ProfileModal";
import { layoutRealmsForModules } from "../data/realmConfig";
import "../styles/feedback.css";

const Dashboard = () => {
  const { user } = useAuth();
  const { t, language, formatNumber, getModuleTitle, getModuleDescription, getArticleList, getFeedbackComment, translateCategory } = useLanguage();
  const { sfx } = useGameAudio();
  const location = useLocation();
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  const [stats, setStats] = useState({ points: 0, level: 1, badges: [], completedCount: 0, totalModules: 0 });
  const [modules, setModules] = useState([]);
  const [knowledge, setKnowledge] = useState([]);
  const [myFeedbacks, setMyFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [selectedModIndex, setSelectedModIndex] = useState(0);
  const [briefingModule, setBriefingModule] = useState(null);
  const [trophiesOpen, setTrophiesOpen] = useState(false);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [selectedFeedbackModule, setSelectedFeedbackModule] = useState(null);

  const fetchMyFeedbacks = async () => {
    try {
      const res = await api.get("/feedback/my");
      if (res.data.success) setMyFeedbacks(res.data.feedbacks || []);
    } catch {
      // silent
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setLoadError(false);
      const [progressRes, modulesRes, knowledgeRes, feedbackRes] = await Promise.all([
        api.get("/modules/progress/summary").catch(() => null),
        api.get("/modules").catch(() => null),
        api.get("/knowledge").catch(() => null),
        api.get("/feedback/my").catch(() => null),
      ]);

      if (!modulesRes?.data?.success) {
        setLoadError(true);
      } else {
        const mods = modulesRes.data.modules || [];
        setModules(mods);
        const nextIdx = mods.findIndex((m) => !m.userProgress?.completed && (progressRes?.data?.stats?.level || 1) >= m.requiredLevel);
        setSelectedModIndex(nextIdx >= 0 ? nextIdx : 0);
      }

      if (progressRes?.data?.success) setStats(progressRes.data.stats);
      if (knowledgeRes?.data?.success) setKnowledge(knowledgeRes.data.articles || []);
      if (feedbackRes?.data?.success) setMyFeedbacks(feedbackRes.data.feedbacks || []);
    } catch (err) {
      console.error("Failed to load world map data", err);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [location.key]);

  if (loading) {
    return (
      <WorldBackdrop3D biome="world" className="game-shell">
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <ExplorerCharacter state="walking" size={160} />
          <div className="storybook-panel" style={{ padding: "14px 28px", fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700 }}>
            {t("loadingDashboard")}
          </div>
        </div>
      </WorldBackdrop3D>
    );
  }

  const completedModules = modules.filter((m) => m.userProgress?.completed);
  const displayKnowledge = getArticleList(knowledge);
  const feedbackMap = myFeedbacks.reduce((acc, f) => {
    const k = f.module?._id || f.module;
    if (k) acc[k.toString()] = f;
    return acc;
  }, {});

  const { items: mapItems, mapHeight } = layoutRealmsForModules(modules);
  const activeExplorerRealm = mapItems[selectedModIndex]?.realm || null;
  const scaleY = mapHeight / 100;
  const riverY = mapHeight - 90;

  // Build SVG path string connecting dynamic collision-free realm coordinates
  const trailPoints = mapItems.map((entry) => entry.realm.mapPos);
  const buildPathD = () => {
    if (trailPoints.length < 2) return "";
    return trailPoints
      .map((pt, i) => {
        if (i === 0) return `M ${pt.x * 10} ${pt.y * scaleY}`;
        const prev = trailPoints[i - 1];
        const cx = ((prev.x + pt.x) / 2) * 10;
        const cy = ((prev.y + pt.y) / 2) * scaleY - (i % 2 === 0 ? 45 : -45);
        return `Q ${cx} ${cy} ${pt.x * 10} ${pt.y * scaleY}`;
      })
      .join(" ");
  };

  const handleSelectRealm = (mod, idx) => {
    sfx.playClick();
    setSelectedModIndex(idx);
    setBriefingModule({ mod, idx, realm: mapItems[idx]?.realm });
  };

  return (
    <WorldBackdrop3D biome="world" className="game-shell">
      <GameHUD
        stats={stats}
        onOpenProfile={() => setProfileModalOpen(true)}
        onOpenAchievements={() => setTrophiesOpen(true)}
      />

      <main className="world-map-stage">
        {/* Compact Explorer Welcome Strip */}
        <motion.section
          className="world-welcome-banner"
          initial={reduced ? {} : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "flex-end", marginTop: -8, marginBottom: -8 }}>
              <ExplorerCharacter state="waving" size={76} />
              <CompanionCharacter state="happy" size={52} />
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#15803D", textTransform: "uppercase", letterSpacing: 0.8 }}>
                {t("yourQuest")}
              </div>
              <h1 style={{ margin: 0, fontSize: 22, color: "#064E3B" }}>
                {t("welcomeBack", { name: user?.name || t("levelExplorer") })}
              </h1>
              <p style={{ margin: "2px 0 0", fontSize: 13.5, color: "#475569", fontWeight: 600 }}>
                {t("dashboardTagline")}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 16,
                background: "#ECFDF5",
                border: "2px solid #6EE7B7",
                fontFamily: "var(--font-display)",
                fontSize: 14,
                fontWeight: 700,
                color: "#065F46",
              }}
            >
              {t("realmsCompletedLabel")}: {formatNumber(stats.completedCount)} / {formatNumber(stats.totalModules || modules.length)}
            </div>
            <button
              type="button"
              className="game-btn game-btn-gold"
              style={{ padding: "9px 16px", fontSize: 14 }}
              onClick={() => {
                sfx.playClick();
                setTrophiesOpen(true);
              }}
            >
              <Award size={16} />
              <span>{t("trophyChestTitle")} ({formatNumber(stats.badges?.length || 0)})</span>
            </button>
          </div>
        </motion.section>

        {/* INTERACTIVE WORLD MAP */}
        <section className="world-canvas-card" aria-label="EduRights Adventure World Map">
          {loadError ? (
            <div style={{ padding: 48, textAlign: "center" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#B91C1C", marginBottom: 14 }}>
                {t("loadDataErrorMsg")}
              </p>
              <button type="button" className="game-btn game-btn-primary" onClick={fetchDashboardData}>
                {t("retryBtn")}
              </button>
            </div>
          ) : (
            <>
          {/* Desktop Illustrated Landscape + Winding Cobblestone Path */}
          <div className="world-desktop-map" style={{ position: "relative", width: "100%", height: mapHeight }}>
            <svg
              viewBox={`0 0 1000 ${mapHeight}`}
              preserveAspectRatio="none"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
            >
              <defs>
                <linearGradient id="mapGrass" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#BAE6FD" />
                  <stop offset="28%" stopColor="#A7F3D0" />
                  <stop offset="65%" stopColor="#4ADE80" />
                  <stop offset="100%" stopColor="#16A34A" />
                </linearGradient>
                <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="50%" stopColor="#0EA5E9" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>

              <rect width="1000" height={mapHeight} fill="url(#mapGrass)" />

              {/* Rolling 3D-inspired terrain ridges */}
              <path d={`M0 ${Math.round(mapHeight * 0.26)} Q240 ${Math.round(mapHeight * 0.15)} 480 ${Math.round(mapHeight * 0.26)} T1000 ${Math.round(mapHeight * 0.22)} L1000 ${mapHeight} L0 ${mapHeight} Z`} fill="#6EE7B7" opacity="0.55" />
              <path d={`M0 ${Math.round(mapHeight * 0.45)} Q280 ${Math.round(mapHeight * 0.35)} 560 ${Math.round(mapHeight * 0.46)} T1000 ${Math.round(mapHeight * 0.41)} L1000 ${mapHeight} L0 ${mapHeight} Z`} fill="#34D399" opacity="0.65" />

              {/* Animated Shimmering Adventure River */}
              <path
                d={`M-20 ${riverY} Q260 ${riverY - 60} 460 ${riverY - 5} T1020 ${riverY - 55}`}
                stroke="url(#riverGrad)"
                strokeWidth="36"
                fill="none"
                strokeLinecap="round"
                opacity="0.82"
              />
              <path
                d={`M-20 ${riverY} Q260 ${riverY - 60} 460 ${riverY - 5} T1020 ${riverY - 55}`}
                stroke="#E0F2FE"
                strokeWidth="6"
                strokeDasharray="18 22"
                fill="none"
                strokeLinecap="round"
                opacity="0.7"
              />

              {/* Wooden River Bridge */}
              <rect x="440" y={riverY - 30} width="60" height="46" rx="6" fill="#92400E" stroke="#451A03" strokeWidth="3" />
              <line x1="452" y1={riverY - 28} x2="452" y2={riverY + 14} stroke="#78350F" strokeWidth="3" />
              <line x1="470" y1={riverY - 28} x2="470" y2={riverY + 14} stroke="#78350F" strokeWidth="3" />
              <line x1="488" y1={riverY - 28} x2="488" y2={riverY + 14} stroke="#78350F" strokeWidth="3" />

              {/* Winding Golden Cobblestone Path connecting Realms */}
              {trailPoints.length > 1 && (
                <>
                  <path
                    d={buildPathD()}
                    stroke="#78350F"
                    strokeWidth="26"
                    fill="none"
                    strokeLinecap="round"
                    opacity="0.35"
                  />
                  <path
                    d={buildPathD()}
                    stroke="#FDE68A"
                    strokeWidth="18"
                    strokeDasharray="16 12"
                    fill="none"
                    strokeLinecap="round"
                  />
                </>
              )}

              {/* Decorative Pine & Woodland Clusters */}
              {[
                { x: 75, y: 200 },
                { x: 240, y: riverY + 5 },
                { x: 560, y: 185 },
                { x: 750, y: riverY + 15 },
                { x: 935, y: riverY - 70 },
              ].map((tree, ti) => (
                <g key={ti} transform={`translate(${tree.x}, ${tree.y})`}>
                  <rect x="-4" y="8" width="8" height="16" fill="#78350F" />
                  <polygon points="0,-24 -16,10 16,10" fill="#15803D" stroke="#052E16" strokeWidth="1.5" />
                  <polygon points="0,-36 -12,-6 12,-6" fill="#22C55E" stroke="#052E16" strokeWidth="1.5" />
                </g>
              ))}
            </svg>

            {/* Realm Landmarks Placed Along the Trail */}
            {mapItems.map(({ mod, realm }, idx) => {
              const isLocked = stats.level < mod.requiredLevel;
              const isCompleted = Boolean(mod.userProgress?.completed);
              const isSelected = idx === selectedModIndex;
              const realmTitle = realm.realmName[language] || realm.realmName.en;

              return (
                <motion.button
                  key={mod._id || mod.slug}
                  type="button"
                  className="world-map-node"
                  style={{ left: `${realm.mapPos.x}%`, top: `${realm.mapPos.y}%` }}
                  whileHover={reduced ? {} : { scale: 1.08 }}
                  whileTap={reduced ? {} : { scale: 0.96 }}
                  onClick={() => handleSelectRealm(mod, idx)}
                >
                  {/* Glowing Portal Ring on Unlocked Realms */}
                  {!isLocked && !reduced && (
                    <motion.div
                      animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.85, 0.45] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                      style={{
                        position: "absolute",
                        bottom: 24,
                        width: 112,
                        height: 30,
                        borderRadius: "50%",
                        background: isCompleted
                          ? "radial-gradient(circle, rgba(34,197,94,0.55), transparent 70%)"
                          : isSelected
                          ? "radial-gradient(circle, rgba(250,204,21,0.75), transparent 70%)"
                          : "radial-gradient(circle, rgba(56,189,248,0.55), transparent 70%)",
                        pointerEvents: "none",
                      }}
                    />
                  )}

                  <div style={{ position: "relative" }}>
                    <RealmLandmark
                      realmId={realm.realmId}
                      locked={isLocked}
                      completed={isCompleted}
                      size={112}
                    />
                    <span className={`world-node-badge ${isCompleted ? "done" : isLocked ? "lock" : "open"}`}>
                      {isCompleted ? (
                        <>
                          <CheckCircle2 size={12} /> {formatNumber(mod.userProgress?.quizScore)}%
                        </>
                      ) : isLocked ? (
                        <>
                          <Lock size={11} /> {t("lockedLevelShort", { level: formatNumber(mod.requiredLevel) })}
                        </>
                      ) : (
                        <>
                          <Sparkles size={11} /> +{formatNumber(mod.pointsReward)} XP
                        </>
                      )}
                    </span>
                  </div>

                  <div className={`world-node-label ${isLocked ? "locked" : isCompleted ? "completed" : ""}`}>
                    <div>{realmTitle}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#64748B", marginTop: 2 }}>
                      {getModuleTitle(mod)}
                    </div>
                  </div>
                </motion.button>
              );
            })}

            {/* Moving Explorer Tara & Companion Pip on the Map! */}
            {activeExplorerRealm && (
              <motion.div
                style={{
                  position: "absolute",
                  zIndex: 18,
                  pointerEvents: "none",
                  display: "flex",
                  alignItems: "flex-end",
                  transform: "translate(-50%, -15%)",
                }}
                animate={{
                  left: `${Math.min(92, activeExplorerRealm.mapPos.x + 4)}%`,
                  top: `${Math.min(86, activeExplorerRealm.mapPos.y + 4)}%`,
                }}
                transition={{ type: "spring", stiffness: 70, damping: 14 }}
              >
                <ExplorerCharacter state="idle" size={74} />
                <CompanionCharacter state="happy" size={46} />
              </motion.div>
            )}
          </div>

          {/* Mobile Friendly Vertical Adventure Trail */}
          <div className="world-mobile-trail">
            {mapItems.map(({ mod, realm }, idx) => {
              const isLocked = stats.level < mod.requiredLevel;
              const isCompleted = Boolean(mod.userProgress?.completed);
              const realmTitle = realm.realmName[language] || realm.realmName.en;

              return (
                <div
                  key={mod._id || mod.slug}
                  className="storybook-panel"
                  style={{
                    padding: 16,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    opacity: isLocked ? 0.85 : 1,
                  }}
                >
                  <RealmLandmark realmId={realm.realmId} locked={isLocked} completed={isCompleted} size={78} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#0F766E" }}>{realmTitle}</div>
                    <h3 style={{ margin: "2px 0", fontSize: 17 }}>{getModuleTitle(mod)}</h3>
                    <div style={{ fontSize: 12.5, color: "#475569", marginBottom: 8 }}>
                      +{formatNumber(mod.pointsReward)} XP · {t("lockedLevelShort", { level: formatNumber(mod.requiredLevel) })}
                    </div>
                    <button
                      type="button"
                      className={`game-btn ${isLocked ? "game-btn-ghost" : "game-btn-primary"}`}
                      style={{ padding: "8px 14px", fontSize: 13.5 }}
                      onClick={() => handleSelectRealm(mod, idx)}
                    >
                      {isLocked ? (
                        <>
                          <Lock size={14} /> {t("badgeLocked")} ({t("lockedLevelShort", { level: formatNumber(mod.requiredLevel) })})
                        </>
                      ) : (
                        <>
                          <Play size={14} /> {isCompleted ? t("replayEpisodeBtn") : t("playEpisodeBtn")}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
            </>
          )}
        </section>

        {/* Explorer's Quick Shelf Bar (Knowledge Hub + Completed Feedback Shortcut) */}
        <section style={{ marginTop: 22, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
          <div className="storybook-wood-panel" style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <h2 style={{ margin: 0, fontSize: 20, color: "#78350F", display: "flex", alignItems: "center", gap: 8 }}>
                <BookOpen size={20} /> {t("knowledgeHubSection")}
              </h2>
              <Link to="/knowledge" className="game-btn game-btn-gold" style={{ padding: "6px 12px", fontSize: 13 }}>
                {t("viewAll")}
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {displayKnowledge.slice(0, 3).map((art) => (
                <Link
                  key={art._id}
                  to={`/knowledge/${art._id}`}
                  style={{
                    background: "#FFFFFF",
                    border: "2px solid #FDE68A",
                    borderRadius: 14,
                    padding: "10px 14px",
                    textDecoration: "none",
                    color: "#1E293B",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#0F766E", textTransform: "uppercase" }}>
                    {translateCategory(art.category)}
                    {art.category !== "case-study" &&
                      Array.isArray(art.secondaryCategories) &&
                      art.secondaryCategories.includes("case-study") && (
                        <span style={{ marginLeft: 6, color: "#92400E" }}>· {t("caseStudyBadge")}</span>
                      )}
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15 }}>{art.title}</div>
                </Link>
              ))}
            </div>
          </div>

          <div
            id="dashboard-feedback"
            style={{
              background: "linear-gradient(180deg, #FFFDF5 0%, #ECFDF5 100%)",
              border: "3px solid #34D399",
              borderRadius: 24,
              boxShadow: "0 14px 32px rgba(6, 78, 59, 0.16), 0 5px 0 #15803D",
              padding: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
              <h2 style={{ margin: 0, fontSize: 20, color: "#064E3B", display: "flex", alignItems: "center", gap: 8 }}>
                <MessageSquarePlus size={20} color="#16A34A" /> {t("moduleFeedback")}
              </h2>
              {completedModules.length > 0 && (
                <button
                  type="button"
                  className="game-btn"
                  style={{
                    padding: "7px 14px",
                    fontSize: 13,
                    background: "linear-gradient(180deg, #22C55E 0%, #16A34A 100%)",
                    color: "#FFFFFF",
                    boxShadow: "0 4px 0 #15803D, 0 8px 16px rgba(22, 163, 74, 0.28)",
                  }}
                  onClick={() => {
                    setSelectedFeedbackModule(completedModules[0]);
                    setFeedbackModalOpen(true);
                  }}
                >
                  {t("giveFeedback")}
                </button>
              )}
            </div>

            {completedModules.length === 0 ? (
              <p style={{ color: "#065F46", fontSize: 14, lineHeight: 1.5, margin: 0 }}>
                {t("feedbackUnlockDesc")}
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {completedModules.slice(0, 3).map((mod) => {
                  const fb = feedbackMap[mod._id?.toString()];
                  return (
                    <div
                      key={mod._id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        background: "#FFFFFF",
                        border: "2px solid #A7F3D0",
                        borderRadius: 14,
                        padding: "10px 14px",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14.5, color: "#064E3B" }}>
                          {getModuleTitle(mod)}
                        </div>
                        <div style={{ fontSize: 12.5, color: "#065F46" }}>
                          {fb ? t("feedbackRated", { rating: formatNumber(fb.rating) }) : t("notReviewedYet")}
                          {fb?.comment ? ` — "${getFeedbackComment(fb).slice(0, 40)}"` : ""}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="game-btn"
                        style={{
                          padding: "6px 12px",
                          fontSize: 12.5,
                          background: "#FFFBEB",
                          border: "2px solid #FCD34D",
                          color: "#78350F",
                          boxShadow: "0 3px 0 #D97706",
                        }}
                        onClick={() => {
                          setSelectedFeedbackModule(mod);
                          setFeedbackModalOpen(true);
                        }}
                      >
                        {fb ? t("editFeedback") : t("leaveFeedback")}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* REALM MISSION BRIEFING MODAL */}
      <AnimatePresence>
        {briefingModule && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transitionEnd: { display: "none" } }}
            onClick={() => setBriefingModule(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(15, 23, 42, 0.62)",
              backdropFilter: "blur(6px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 18,
              zIndex: 100,
              pointerEvents: briefingModule ? "auto" : "none",
            }}
          >
            <motion.div
              initial={reduced ? {} : { scale: 0.9, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={reduced ? {} : { scale: 0.92, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="storybook-panel"
              style={{ maxWidth: 560, width: "100%", padding: 26, position: "relative" }}
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setBriefingModule(null)}
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: "2px solid #E2E8F0",
                  background: "#FFFFFF",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={18} />
              </button>

              {(() => {
                const { mod, realm } = briefingModule;
                const isLocked = stats.level < mod.requiredLevel;
                const isCompleted = Boolean(mod.userProgress?.completed);
                const realmTitle = realm.realmName[language] || realm.realmName.en;
                const realmTag = realm.tagline[language] || realm.tagline.en;

                return (
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
                      <RealmLandmark realmId={realm.realmId} locked={isLocked} completed={isCompleted} size={115} />
                      <div style={{ flex: 1, minWidth: 220 }}>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "4px 12px",
                            borderRadius: 999,
                            background: isLocked ? "#E2E8F0" : "#ECFDF5",
                            color: isLocked ? "#475569" : "#065F46",
                            fontSize: 12,
                            fontWeight: 800,
                            marginBottom: 6,
                          }}
                        >
                          <Compass size={13} /> {realmTitle}
                        </span>
                        <h2 style={{ margin: "0 0 6px", fontSize: 24, color: "#0F172A" }}>{getModuleTitle(mod)}</h2>
                        <p style={{ margin: 0, fontSize: 14.5, color: "#475569", lineHeight: 1.45 }}>
                          {getModuleDescription(mod)}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: 16,
                        padding: 14,
                        borderRadius: 18,
                        background: "#FFFBEB",
                        border: "2px solid #FDE68A",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <CompanionCharacter state={isLocked ? "curious" : "cheering"} size={66} />
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#78350F" }}>
                        {isLocked
                          ? `${t("pipSays")} ${t("lockedRealmHint", { level: formatNumber(mod.requiredLevel) })}`
                          : `${t("pipSays")} "${realmTag}"`}
                      </p>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 18, flexWrap: "wrap", gap: 10 }}>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <span className="hud-xp-chip" style={{ fontSize: 13, padding: "5px 12px" }}>
                          +{formatNumber(mod.pointsReward)} XP
                        </span>
                        {isCompleted && (
                          <span
                            style={{
                              padding: "5px 12px",
                              borderRadius: 999,
                              background: "#DCFCE7",
                              color: "#15803D",
                              fontWeight: 800,
                              fontSize: 13,
                            }}
                          >
                            {t("score")}: {formatNumber(mod.userProgress?.quizScore)}%
                          </span>
                        )}
                      </div>

                      {!isLocked ? (
                        <button
                          type="button"
                          className="game-btn game-btn-primary"
                          onClick={() => {
                            sfx.playDiscover();
                            setBriefingModule(null);
                            navigate(`/modules/${mod.slug}`);
                          }}
                        >
                          <Play size={18} />
                          <span>
                            {isCompleted
                              ? t("replayEpisodeBtn")
                              : mod.userProgress?.hasCheckpoint
                              ? t("resumeEpisodeBtn")
                              : t("playEpisodeBtn")}
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="game-btn game-btn-ghost"
                          onClick={() => setBriefingModule(null)}
                        >
                          <Lock size={16} />
                          <span>{t("badgeLocked")} ({t("lockedLevelShort", { level: formatNumber(mod.requiredLevel) })})</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ANIMATED COLLECTIBLE TROPHY CHEST */}
      <TrophyChestModal
        isOpen={trophiesOpen}
        onClose={() => setTrophiesOpen(false)}
        stats={stats}
        modules={modules}
      />

      <FeedbackModal
        isOpen={feedbackModalOpen}
        onClose={() => setFeedbackModalOpen(false)}
        module={selectedFeedbackModule}
        completedModules={completedModules}
        onFeedbackSubmitted={() => fetchMyFeedbacks()}
      />

      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
    </WorldBackdrop3D>
  );
};

export default Dashboard;
