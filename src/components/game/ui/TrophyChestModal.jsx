import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Award, Lock, Sparkles, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { useGameAudio } from "../../../context/GameAudioContext";
import CollectibleBadge from "./CollectibleBadge";
import { BADGE_CATALOG, matchCatalogBadge } from "../../../data/badgeCatalog";
import { getLocalizedBadgeMeta } from "../../../data/episodeTranslations";
import LevelProgressBar from "../../LevelProgressBar";

/**
 * Animated Explorer's Trophy Chest Modal
 * - Plays chest-opening animation with golden light burst
 * - Displays all real earned MongoDB badges in full metallic color
 * - Displays uncollected badges as mysterious silhouettes with unlock conditions
 * - Interactive badge inspector panel
 */
const LEGACY_SLUG_BY_BADGE = {
  "Safety Guardian": "my-safety-and-identity",
  "Life Protector": "my-life-and-wellbeing",
  "Knowledge Seeker": "my-learning-and-growth",
  "Voice Champion": "my-voice-and-freedom",
  "Equality Hero": "my-family-equality-and-inclusion",
  "Play & Privacy Star": "my-play-and-privacy",
};

const TrophyChestModal = ({ isOpen, onClose, stats, modules = [] }) => {
  const { t, language, getBadgeName, getBadgeDescription, getModuleTitle, formatNumber } = useLanguage();
  const { sfx } = useGameAudio();
  const reduced = useReducedMotion();

  const [chestOpened, setChestOpened] = useState(false);
  const [selectedBadgeId, setSelectedBadgeId] = useState(null);

  const earnedBadges = stats?.badges || [];
  const norm = (s = "") => String(s || "").trim().toLowerCase();

  // Track which module slugs are represented by active modules in DB
  const activeModulesBySlug = new Map();
  (Array.isArray(modules) ? modules : []).forEach((m) => {
    if (m?.slug) activeModulesBySlug.set(m.slug, m);
  });

  const findEarnedMatch = (slotName, moduleSlug = "") => {
    return earnedBadges.find((ub) => {
      if (moduleSlug && ub.moduleSlug && ub.moduleSlug === moduleSlug && norm(ub.name) === norm(slotName)) {
        return true;
      }
      if (norm(ub.name) && norm(slotName) && norm(ub.name) === norm(slotName)) {
        return true;
      }
      return false;
    });
  };

  const catalogWithStatus = [];
  const consumedEarnedIndices = new Set();

  // 1) Active module badges configured dynamically in Admin / DB
  (Array.isArray(modules) ? modules : []).forEach((m) => {
    const bCfg = m?.badge;
    const legacyDefault = BADGE_CATALOG.find((c) => LEGACY_SLUG_BY_BADGE[c.name] === m.slug);

    if (bCfg && bCfg.enabled === false) {
      return;
    }

    const badgeName = bCfg?.name || legacyDefault?.name;
    if (!badgeName) return;

    const localizedCat = legacyDefault ? getLocalizedBadgeMeta(legacyDefault, language) : null;
    const modTitle = getModuleTitle(m);
    const matched = findEarnedMatch(badgeName, m.slug);
    if (matched) {
      const eIdx = earnedBadges.indexOf(matched);
      if (eIdx >= 0) consumedEarnedIndices.add(eIdx);
    }

    const rawDescription =
      bCfg?.description ||
      localizedCat?.description ||
      t("customBadgeAwardDesc", { module: modTitle });

    catalogWithStatus.push({
      id: `mod-${m._id || m.slug}`,
      moduleSlug: m.slug,
      name: badgeName,
      tier: matched?.tier || bCfg?.tier || legacyDefault?.tier || "gold",
      icon: matched?.icon || bCfg?.icon || legacyDefault?.id || "award",
      imageUrl: matched?.imageUrl || bCfg?.imageUrl || "",
      translations: matched?.translations || bCfg?.translations || {},
      category: localizedCat?.category || t("specialAwardLabel"),
      description: getBadgeDescription(
        { description: rawDescription, translations: matched?.translations || bCfg?.translations },
        rawDescription
      ),
      condition: localizedCat?.condition || `${t("score")} 70%+ — ${modTitle}`,
      earned: Boolean(matched),
      earnedAt: matched?.earnedAt || null,
      rawBadge: matched || { name: badgeName, translations: bCfg?.translations },
      rawName: matched?.name || badgeName,
    });
  });

  // 2) Level Milestone badges (plus any legacy Realm Conquest badges if modules prop wasn't passed)
  BADGE_CATALOG.forEach((item) => {
    const legacySlug = LEGACY_SLUG_BY_BADGE[item.name];
    if (legacySlug && activeModulesBySlug.has(legacySlug)) {
      return; // Already represented cleanly by active module configuration
    }
    const matched = findEarnedMatch(item.name, legacySlug || "");
    if (matched) {
      const eIdx = earnedBadges.indexOf(matched);
      if (eIdx >= 0) consumedEarnedIndices.add(eIdx);
    }
    const localized = getLocalizedBadgeMeta(item, language);
    catalogWithStatus.push({
      ...localized,
      imageUrl: matched?.imageUrl || "",
      icon: matched?.icon || item.id,
      translations: matched?.translations || {},
      earned: Boolean(matched),
      earnedAt: matched?.earnedAt || null,
      rawBadge: matched || item.name,
      rawName: matched?.name || item.name,
    });
  });

  // 3) Include previously earned student badges not matching any current active slot (e.g., edited/deleted modules)
  earnedBadges.forEach((ub, idx) => {
    if (consumedEarnedIndices.has(idx)) return;
    const cat = matchCatalogBadge(ub.name);
    catalogWithStatus.unshift({
      id: `custom-${idx}`,
      name: ub.name,
      tier: ub.tier || cat?.tier || "gold",
      icon: ub.icon || cat?.id || "award",
      imageUrl: ub.imageUrl || "",
      translations: ub.translations || {},
      category: t("specialAwardLabel"),
      description: getBadgeDescription(ub, t("earnedDuringAdventure")),
      condition: t("specialAwardLabel"),
      earned: true,
      earnedAt: ub.earnedAt,
      rawBadge: ub,
      rawName: ub.name,
    });
  });

  useEffect(() => {
    if (!isOpen) {
      setChestOpened(false);
      setSelectedBadgeId(null);
      return;
    }
    sfx.playUnlock();
    const timer = setTimeout(() => setChestOpened(true), reduced ? 0 : 420);
    return () => clearTimeout(timer);
  }, [isOpen, reduced, sfx]);

  if (!isOpen) return null;

  const earnedCount = catalogWithStatus.filter((b) => b.earned).length;
  const selectedEntry =
    (selectedBadgeId && catalogWithStatus.find((b) => b.id === selectedBadgeId)) ||
    catalogWithStatus.find((b) => b.earned) ||
    catalogWithStatus[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(15, 23, 42, 0.72)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 16,
          zIndex: 120,
        }}
      >
        <motion.div
          initial={reduced ? {} : { scale: 0.88, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          exit={reduced ? {} : { scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="storybook-wood-panel"
          style={{
            maxWidth: 820,
            width: "100%",
            maxHeight: "90vh",
            overflowY: "auto",
            padding: "24px 26px",
            position: "relative",
          }}
        >
          <button
            type="button"
            aria-label="Close Trophy Chest"
            onClick={onClose}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "2px solid #D97706",
              background: "#FFFFFF",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#1E293B",
            }}
          >
            <X size={18} />
          </button>

          {/* Animated Treasure Chest Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", marginBottom: 16 }}>
            <div style={{ position: "relative", width: 92, height: 84, flexShrink: 0 }}>
              {/* Golden Glow Burst */}
              {chestOpened && !reduced && (
                <motion.div
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: [1, 1.25, 1.05], opacity: [0.9, 0.55, 0.75] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  style={{
                    position: "absolute",
                    inset: -10,
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(255,200,87,0.85), transparent 70%)",
                  }}
                />
              )}
              <svg viewBox="0 0 100 90" width="92" height="84" style={{ position: "relative", zIndex: 2 }}>
                {/* Chest Base */}
                <rect x="14" y="42" width="72" height="38" rx="8" fill="#8E5D1A" stroke="#1E293B" strokeWidth="3" />
                <rect x="20" y="42" width="8" height="38" fill="#F59E0B" />
                <rect x="72" y="42" width="8" height="38" fill="#F59E0B" />
                {/* Chest Lid (opens smoothly!) */}
                <motion.g
                  style={{ originX: "50px", originY: "42px" }}
                  animate={{ rotate: chestOpened ? -26 : 0, y: chestOpened ? -8 : 0 }}
                  transition={{ type: "spring", stiffness: 120, damping: 12 }}
                >
                  <path d="M12 42 C12 20, 88 20, 88 42 Z" fill="#B45309" stroke="#1E293B" strokeWidth="3" />
                  <rect x="44" y="34" width="12" height="12" rx="3" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
                </motion.g>
                {/* Glow inside chest when open */}
                {chestOpened && (
                  <ellipse cx="50" cy="43" rx="26" ry="5" fill="#FFFDF5" opacity="0.95" />
                )}
              </svg>
            </div>

            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#0F766E", textTransform: "uppercase", letterSpacing: 0.7, display: "flex", alignItems: "center", gap: 6 }}>
                <Sparkles size={14} /> {t("badgesCollectedLabel")} ({formatNumber(earnedCount)} / {formatNumber(catalogWithStatus.length)})
              </div>
              <h2 style={{ margin: "2px 0 4px", fontSize: 26, color: "#1E293B" }}>
                {t("trophyChestTitle")}
              </h2>
              <p style={{ margin: 0, fontSize: 13.5, color: "#526082", fontWeight: 600 }}>
                {t("selectBadgePrompt")}
              </p>
            </div>
          </div>

          {/* Level Progress Bar */}
          <div style={{ background: "#FFFFFF", padding: 14, borderRadius: 18, border: "2px solid #FDE68A", marginBottom: 18 }}>
            <LevelProgressBar points={stats?.points || 0} level={stats?.level || 1} />
          </div>

          {/* Selected Badge Inspector */}
          {selectedEntry && (
            <motion.div
              key={selectedEntry.id}
              initial={reduced ? {} : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="storybook-panel"
              style={{
                padding: "16px 20px",
                marginBottom: 18,
                display: "flex",
                alignItems: "center",
                gap: 18,
                flexWrap: "wrap",
              }}
            >
              <CollectibleBadge badgeDef={selectedEntry} earned={selectedEntry.earned} size={96} />
              <div style={{ flex: 1, minWidth: 220 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      padding: "3px 10px",
                      borderRadius: 999,
                      background: selectedEntry.earned ? "#E0F2FE" : "#E2E8F0",
                      color: selectedEntry.earned ? "#0F766E" : "#475569",
                    }}
                  >
                    {selectedEntry.category}
                  </span>
                  {selectedEntry.earned ? (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 800, color: "#0F766E" }}>
                      <CheckCircle2 size={14} /> {t("earnedStatus")}
                    </span>
                  ) : (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 800, color: "#64748B" }}>
                      <Lock size={13} /> {t("lockedStatus")}
                    </span>
                  )}
                </div>
                <h3 style={{ margin: "0 0 4px", fontSize: 21, color: "#1E293B" }}>
                  {getBadgeName(selectedEntry.rawBadge || selectedEntry.rawName)}
                </h3>
                <p style={{ margin: "0 0 6px", fontSize: 14, color: "#526082", lineHeight: 1.45 }}>
                  {selectedEntry.description}
                </p>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: "#B45309" }}>
                  {t("unlockConditionLabel")}: {selectedEntry.condition}
                </div>
              </div>
            </motion.div>
          )}

          {/* Collectible Grid */}
          <h3 style={{ margin: "0 0 12px", fontSize: 18, color: "#1E293B", display: "flex", alignItems: "center", gap: 8 }}>
            <Award size={19} color="#0F766E" /> {t("yourBadges")}
          </h3>
          <div className="trophy-grid">
            {catalogWithStatus.map((badge) => {
              const isSel = selectedEntry?.id === badge.id;
              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={() => {
                    sfx.playClick();
                    setSelectedBadgeId(badge.id);
                  }}
                  className={`trophy-slot ${badge.earned ? "" : "locked"} ${isSel ? "selected" : ""}`}
                >
                  <CollectibleBadge badgeDef={badge} earned={badge.earned} size={74} />
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 13.5, fontWeight: 700, color: badge.earned ? "#1E293B" : "#475569" }}>
                    {getBadgeName(badge.rawBadge || badge.rawName)}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: badge.earned ? "#0F766E" : "#64748B" }}>
                    {badge.earned ? t("earnedStatus") : t("lockedStatus")}
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TrophyChestModal;
