import { motion, useReducedMotion } from "framer-motion";

/**
 * Distinct 2.5D animated environment scenery layers that render inside
 * the episode stage viewport so every scene & module looks visually unique.
 */
const EpisodeEnvironment = ({ env = "street-lanterns" }) => {
  const reduced = useReducedMotion();

  switch (env) {
    case "school-gate":
    case "art-studio":
      return (
        <svg viewBox="0 0 900 280" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          {/* Sunlit School Campus / Studio Backdrop */}
          <rect width="900" height="280" fill="transparent" />
          {/* Campus Ground */}
          <path d="M0 215 Q450 198 900 215 L900 280 L0 280 Z" fill="#FDE6D2" opacity="0.92" />
          <path d="M290 212 L340 280 H560 L610 212 Z" fill="#F59E0B" opacity="0.55" />
          {/* School Building */}
          <rect x="65" y="75" width="230" height="138" rx="10" fill="#FFFDF5" stroke="#0F766E" strokeWidth="3" />
          <polygon points="50,78 180,30 310,78" fill="#E11D48" stroke="#1E293B" strokeWidth="3" />
          <circle cx="180" cy="60" r="14" fill="#E0F2FE" stroke="#0F766E" strokeWidth="2.5" />
          <rect x="155" y="138" width="50" height="75" rx="6" fill="#0284C7" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="92" y="112" width="38" height="36" rx="5" fill="#14B8A6" stroke="#0F766E" strokeWidth="2" />
          <rect x="230" y="112" width="38" height="36" rx="5" fill="#14B8A6" stroke="#0F766E" strokeWidth="2" />
          {/* Right Side Art Easel / Library Arch */}
          {env === "art-studio" ? (
            <g transform="translate(690, 95)">
              <line x1="25" y1="20" x2="10" y2="120" stroke="#8E5D1A" strokeWidth="5" />
              <line x1="65" y1="20" x2="80" y2="120" stroke="#8E5D1A" strokeWidth="5" />
              <rect x="14" y="12" width="62" height="52" rx="6" fill="#FFFDF5" stroke="#0F766E" strokeWidth="3" />
              <circle cx="36" cy="34" r="10" fill="#F59E0B" />
              <path d="M24 54 Q45 36 66 54" stroke="#E11D48" strokeWidth="4" fill="none" />
            </g>
          ) : (
            <g transform="translate(670, 90)">
              <rect x="0" y="25" width="150" height="95" rx="8" fill="#E0F2FE" stroke="#0F766E" strokeWidth="3" />
              <rect x="18" y="42" width="114" height="44" rx="5" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
              <line x1="30" y1="58" x2="115" y2="58" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
              <line x1="30" y1="72" x2="95" y2="72" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
        </svg>
      );

    case "care-harbour":
    case "school-fountain":
      return (
        <svg viewBox="0 0 900 280" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <path d="M0 212 Q450 194 900 212 L900 280 L0 280 Z" fill="#FFE6C7" opacity="0.92" />
          {/* Care Centre / Health Lighthouse */}
          <rect x="70" y="88" width="190" height="124" rx="12" fill="#FFFDF5" stroke="#0F766E" strokeWidth="3" />
          <polygon points="56,90 165,44 274,90" fill="#14B8A6" stroke="#1E293B" strokeWidth="3" />
          <path d="M165 112 C165 112, 148 100, 148 89 C148 83, 157 79, 165 86 C173 79, 182 83, 182 89 C182 100, 165 112, 165 112 Z" fill="#E11D48" />
          <rect x="140" y="146" width="50" height="66" rx="6" fill="#0F766E" />
          {/* Right Side Water Spring Fountain / Fruit Stand */}
          <g transform="translate(650, 120)">
            <ellipse cx="90" cy="86" rx="82" ry="18" fill="#14B8A6" stroke="#0F766E" strokeWidth="3" />
            <rect x="76" y="34" width="28" height="52" rx="6" fill="#FFFDF5" stroke="#0F766E" strokeWidth="2.5" />
            <motion.path
              d="M76 42 Q55 58 58 84 M104 42 Q125 58 122 84"
              stroke="#BAE6FD"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              animate={reduced ? {} : { opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          </g>
        </svg>
      );

    case "echo-plaza":
    case "club-hall":
      return (
        <svg viewBox="0 0 900 280" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <path d="M0 212 Q450 198 900 212 L900 280 L0 280 Z" fill="#FFE8C2" opacity="0.92" />
          {/* Bunting Festival Banners */}
          <path d="M0 44 Q225 90 450 44 T900 44" stroke="#1E293B" strokeWidth="2.5" fill="none" />
          {[90, 190, 310, 450, 590, 710, 810].map((bx, i) => (
            <polygon
              key={i}
              points={`${bx - 16},56 ${bx + 16},56 ${bx},82`}
              fill={["#F59E0B", "#E11D48", "#14B8A6", "#0284C7"][i % 4]}
            />
          ))}
          {/* Amphitheater Stage */}
          <rect x="100" y="138" width="700" height="78" rx="14" fill="#FFFDF5" stroke="#0284C7" strokeWidth="3" />
          <rect x="130" y="102" width="120" height="36" rx="8" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="650" y="102" width="120" height="36" rx="8" fill="#14B8A6" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );

    case "village-bridge":
    case "science-stage":
      return (
        <svg viewBox="0 0 900 280" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <path d="M0 214 Q450 198 900 214 L900 280 L0 280 Z" fill="#FDE8CE" opacity="0.94" />
          {/* Community Cottage */}
          <rect x="64" y="102" width="170" height="110" rx="10" fill="#FFFDF5" stroke="#D97706" strokeWidth="3" />
          <polygon points="48,104 149,54 250,104" fill="#0F766E" stroke="#1E293B" strokeWidth="3" />
          {/* Accessible Ramp Leading Onto Stage */}
          <polygon points="560,214 680,154 840,154 840,214" fill="#BAE6FD" stroke="#0F766E" strokeWidth="3" />
          <line x1="560" y1="196" x2="680" y2="136" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <line x1="680" y1="136" x2="840" y2="136" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case "kite-meadow":
    case "crystal-vault":
      return (
        <svg viewBox="0 0 900 280" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <path d="M0 214 Q450 196 900 214 L900 280 L0 280 Z" fill="#A7F3D0" opacity="0.92" />
          {/* Flying Kites */}
          <motion.g
            animate={reduced ? {} : { y: [0, -10, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <polygon points="150,40 176,66 150,98 124,66" fill="#E11D48" stroke="#FFFDF5" strokeWidth="2.5" />
            <path d="M150 98 Q140 120 156 135" stroke="#F59E0B" strokeWidth="3" fill="none" />
          </motion.g>
          {/* Crystal Observatory Vault */}
          <g transform="translate(650, 82)">
            <rect x="18" y="48" width="144" height="84" rx="12" fill="#1E293B" stroke="#14B8A6" strokeWidth="3" />
            <path d="M14 52 Q90 4 166 52 Z" fill="#0284C7" stroke="#F59E0B" strokeWidth="3" />
            <rect x="70" y="76" width="40" height="36" rx="8" fill="#F59E0B" />
            <path d="M78 76 V66 C78 58, 102 58, 102 66 V76" stroke="#F59E0B" strokeWidth="4" fill="none" />
          </g>
        </svg>
      );

    case "records-hall":
    case "street-lanterns":
    default:
      return (
        <svg viewBox="0 0 900 280" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <path d="M0 214 Q450 198 900 214 L900 280 L0 280 Z" fill="#E0F2FE" opacity="0.92" />
          {/* Glowing Street Lanterns */}
          {[140, 760].map((lx, i) => (
            <g key={i} transform={`translate(${lx}, 70)`}>
              <rect x="-4" y="24" width="8" height="122" fill="#1E293B" />
              <circle cx="0" cy="18" r="18" fill="#F59E0B" opacity="0.35" />
              <rect x="-10" y="6" width="20" height="24" rx="5" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.5" />
            </g>
          ))}
          {/* Neighborhood Safe Cottage / Records Hall */}
          <rect x="330" y="96" width="240" height="118" rx="12" fill="#FFFDF5" stroke="#0F766E" strokeWidth="3" />
          <polygon points="312,98 450,48 588,98" fill="#0284C7" stroke="#1E293B" strokeWidth="3" />
          <path d="M450 64 L462 69 V80 C462 88, 450 93, 450 93 C450 93, 438 88, 438 80 V69 Z" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
        </svg>
      );
  }
};

export default EpisodeEnvironment;
