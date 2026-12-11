import { motion, useReducedMotion } from "framer-motion";

const BIOME_PALETTES = {
  world: {
    skyTop: "#60A5FA",
    skyMid: "#BAE6FD",
    skyBottom: "#FEF9C3",
    hillBack: "#6EE7B7",
    hillMid: "#34D399",
    hillFront: "#10B981",
    sun: "#FDE047",
    water: "#38BDF8",
  },
  "safety-forest": {
    skyTop: "#0F766E",
    skyMid: "#5EEAD4",
    skyBottom: "#DCFCE7",
    hillBack: "#15803D",
    hillMid: "#166534",
    hillFront: "#14532D",
    sun: "#FDE68A",
    water: "#2DD4BF",
  },
  "health-island": {
    skyTop: "#0284C7",
    skyMid: "#7DD3FC",
    skyBottom: "#FEF3C7",
    hillBack: "#2DD4BF",
    hillMid: "#14B8A6",
    hillFront: "#0D9488",
    sun: "#FACC15",
    water: "#0EA5E9",
  },
  "education-kingdom": {
    skyTop: "#4F46E5",
    skyMid: "#93C5FD",
    skyBottom: "#FCE7F3",
    hillBack: "#818CF8",
    hillMid: "#34D399",
    hillFront: "#059669",
    sun: "#FDE047",
    water: "#60A5FA",
  },
  "voice-city": {
    skyTop: "#EA580C",
    skyMid: "#FDBA74",
    skyBottom: "#FEF08A",
    hillBack: "#FB923C",
    hillMid: "#F59E0B",
    hillFront: "#D97706",
    sun: "#FFFBEB",
    water: "#38BDF8",
  },
  "equality-village": {
    skyTop: "#0D9488",
    skyMid: "#A7F3D0",
    skyBottom: "#FEF9C3",
    hillBack: "#34D399",
    hillMid: "#10B981",
    hillFront: "#047857",
    sun: "#FDE047",
    water: "#22D3EE",
  },
  "play-mountains": {
    skyTop: "#312E81",
    skyMid: "#8B5CF6",
    skyBottom: "#FBCFE8",
    hillBack: "#6366F1",
    hillMid: "#4F46E5",
    hillFront: "#3730A3",
    sun: "#FDE68A",
    water: "#818CF8",
  },
  library: {
    skyTop: "#1E1B4B",
    skyMid: "#4338CA",
    skyBottom: "#7C3AED",
    hillBack: "#312E81",
    hillMid: "#1E1B4B",
    hillFront: "#0F172A",
    sun: "#FDE047",
    water: "#6366F1",
  },
  auth: {
    skyTop: "#0EA5E9",
    skyMid: "#BAE6FD",
    skyBottom: "#D1FAE5",
    hillBack: "#6EE7B7",
    hillMid: "#34D399",
    hillFront: "#059669",
    sun: "#FDE047",
    water: "#38BDF8",
  },
};

const WorldBackdrop3D = ({ biome = "world", children, className = "" }) => {
  const reduced = useReducedMotion();
  const palette = BIOME_PALETTES[biome] || BIOME_PALETTES.world;
  const isNight = biome === "library" || biome === "play-mountains";

  return (
    <div
      className={`world-backdrop-3d biome-${biome} ${className}`}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100%",
        overflowX: "clip",
        background: `linear-gradient(180deg, ${palette.skyTop} 0%, ${palette.skyMid} 52%, ${palette.skyBottom} 100%)`,
      }}
    >
      {/* Volumetric Sun / Moon + Rotating Rays */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "5%",
          right: "10%",
          width: 140,
          height: 140,
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <motion.div
          animate={reduced ? {} : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            inset: -45,
            borderRadius: "50%",
            background: `repeating-conic-gradient(from 0deg, ${palette.sun}30 0deg 12deg, transparent 12deg 28deg)`,
            filter: "blur(2px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 22,
            borderRadius: "50%",
            background: `radial-gradient(circle at 35% 35%, #FFFFFF, ${palette.sun})`,
            boxShadow: `0 0 60px ${palette.sun}`,
          }}
        />
      </div>

      {/* Drifting Layered Volumetric Clouds */}
      {!reduced && (
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}>
          {[
            { top: "8%", delay: 0, dur: 46, scale: 1.05, opacity: isNight ? 0.25 : 0.85 },
            { top: "18%", delay: 14, dur: 58, scale: 0.78, opacity: isNight ? 0.2 : 0.7 },
            { top: "12%", delay: 28, dur: 52, scale: 0.9, opacity: isNight ? 0.22 : 0.78 },
          ].map((c, idx) => (
            <motion.div
              key={idx}
              initial={{ x: "-20vw" }}
              animate={{ x: "115vw" }}
              transition={{ duration: c.dur, delay: c.delay, repeat: Infinity, ease: "linear" }}
              style={{
                position: "absolute",
                top: c.top,
                opacity: c.opacity,
                transform: `scale(${c.scale})`,
              }}
            >
              <svg width="160" height="64" viewBox="0 0 160 64" fill="none">
                <path
                  d="M28 52 H132 C146 52, 154 40, 148 29 C143 20, 130 18, 122 23 C116 8, 96 4, 82 14 C70 6, 48 12, 44 26 C30 24, 18 35, 22 46 C23 49, 25 52, 28 52 Z"
                  fill="#FFFFFF"
                />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      {/* Ambient Floating Particles / Fireflies */}
      {!reduced && (
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3 }}>
          {[
            { left: "12%", top: "30%", dur: 5.5, delay: 0 },
            { left: "28%", top: "55%", dur: 6.8, delay: 1.2 },
            { left: "48%", top: "24%", dur: 7.2, delay: 0.5 },
            { left: "68%", top: "46%", dur: 5.9, delay: 2.1 },
            { left: "84%", top: "34%", dur: 6.4, delay: 0.9 },
            { left: "38%", top: "74%", dur: 7.5, delay: 1.7 },
          ].map((p, idx) => (
            <motion.div
              key={idx}
              animate={{
                y: [0, -24, 0],
                x: [0, 10, -8, 0],
                opacity: [0.25, 0.9, 0.25],
                scale: [0.8, 1.25, 0.8],
              }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute",
                left: p.left,
                top: p.top,
                width: isNight ? 7 : 6,
                height: isNight ? 7 : 6,
                borderRadius: "50%",
                background: isNight ? "#FDE047" : "#FFFFFF",
                boxShadow: `0 0 12px ${isNight ? "#FDE047" : "#FFFFFF"}`,
              }}
            />
          ))}
        </div>
      )}

      {/* 3D-Inspired Parallax Hills & Horizon Silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "46%",
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <defs>
          <linearGradient id={`hillBack-${biome}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.hillBack} stopOpacity="0.82" />
            <stop offset="100%" stopColor={palette.hillMid} />
          </linearGradient>
          <linearGradient id={`hillFront-${biome}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.hillMid} />
            <stop offset="100%" stopColor={palette.hillFront} />
          </linearGradient>
        </defs>
        {/* Distant Mountain Range */}
        <path
          d="M0 240 Q180 120 380 210 T760 175 T1140 205 T1440 160 L1440 420 L0 420 Z"
          fill={`url(#hillBack-${biome})`}
        />
        {/* Mid Rolling Hills */}
        <path
          d="M0 290 Q240 220 520 275 T1020 250 T1440 280 L1440 420 L0 420 Z"
          fill={`url(#hillFront-${biome})`}
          opacity="0.92"
        />
        {/* Foreground Meadow Curve */}
        <path
          d="M0 345 Q360 305 720 345 T1440 330 L1440 420 L0 420 Z"
          fill={palette.hillFront}
        />
      </svg>

      {/* Foreground Interactive Scene Content */}
      <div style={{ position: "relative", zIndex: 5, width: "100%", minHeight: "100%" }}>
        {children}
      </div>
    </div>
  );
};

export default WorldBackdrop3D;
