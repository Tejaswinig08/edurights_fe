import { motion, useReducedMotion } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import ExplorerCharacter from "./game/characters/ExplorerCharacter";
import CompanionCharacter from "./game/characters/CompanionCharacter";

function BrandPanel({ mode }) {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const isSignup = mode === "signup";

  return (
    <div
      className="brand-panel"
      style={{
        background: "linear-gradient(160deg, #065F46 0%, #0F766E 45%, #0284C7 100%)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "28px 26px",
      }}
    >
      {/* Floating Magical Stars */}
      {!reduced && (
        <motion.div
          animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{ position: "absolute", top: 22, right: 24, color: "#FDE047", opacity: 0.9 }}
        >
          <Sparkles size={28} />
        </motion.div>
      )}

      {/* Brand Emblem */}
      <div className="brand-logo" style={{ position: "relative", zIndex: 2 }}>
        <div
          className="brand-icon"
          style={{
            background: "#FACC15",
            color: "#451A03",
            borderRadius: 14,
            boxShadow: "0 3px 0 #B45309",
          }}
        >
          <Compass size={24} />
        </div>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "#FFFFFF" }}>
          EduRights
        </span>
      </div>

      {/* Animated Character Welcome Scene */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          background: "radial-gradient(circle at 50% 60%, rgba(254, 240, 138, 0.25), rgba(15, 23, 42, 0.12) 72%)",
          borderRadius: 24,
          border: "2px solid rgba(255, 255, 255, 0.28)",
          padding: "16px 12px 10px",
          margin: "16px 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 4 }}>
          <ExplorerCharacter state={isSignup ? "celebrating" : "waving"} size={145} />
          <CompanionCharacter state={isSignup ? "cheering" : "happy"} size={96} />
        </div>
        <div
          style={{
            background: "#FFFDF5",
            color: "#1E293B",
            padding: "8px 14px",
            borderRadius: 16,
            border: "2px solid #F59E0B",
            fontFamily: "var(--font-display)",
            fontSize: 13.5,
            fontWeight: 600,
            textAlign: "center",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.14)",
            marginTop: 4,
          }}
        >
          {isSignup
            ? t("brandBubble1")
            : t("brandBubble2")}
        </div>
      </div>

      {/* Hero Copy */}
      <div className="hero-text" style={{ position: "relative", zIndex: 2 }}>
        <h1 style={{ whiteSpace: "pre-line", fontFamily: "var(--font-display)", fontSize: 28, lineHeight: 1.15 }}>
          {isSignup ? t("brandHeroSignupHeading") : t("brandHeroLoginHeading")}
        </h1>
        <p style={{ fontSize: 14.5, lineHeight: 1.5 }}>{t("brandHeroText")}</p>
      </div>

      <div className="hero-pills" style={{ position: "relative", zIndex: 2 }}>
        <span>{t("learn")}</span>
        <span>{t("explore")}</span>
        <span>{t("play")}</span>
      </div>
    </div>
  );
}

export default BrandPanel;
