import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const TIER_METALS = {
  bronze: { rimA: "#F59E0B", rimB: "#92400E", coreA: "#FFEDD5", coreB: "#FB923C", ribbon: "#E11D48" },
  silver: { rimA: "#E2E8F0", rimB: "#64748B", coreA: "#F8FAFC", coreB: "#94A3B8", ribbon: "#14B8A6" },
  gold: { rimA: "#FFE38E", rimB: "#C78412", coreA: "#14B8A6", coreB: "#095957", ribbon: "#E11D48" },
  purple: { rimA: "#FFE38E", rimB: "#B45309", coreA: "#9880EB", coreB: "#0369A1", ribbon: "#0F766E" },
  royal: { rimA: "#FFF3B0", rimB: "#D97706", coreA: "#0F766E", coreB: "#1E1B4B", ribbon: "#0284C7" },
};

const CollectibleBadge = ({ badgeDef, earned = true, size = 96 }) => {
  const reduced = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const tier = TIER_METALS[badgeDef?.tier || "gold"] || TIER_METALS.gold;
  const uid = `b-${badgeDef?.id || "generic"}-${size}`;
  const customImageUrl = typeof badgeDef?.imageUrl === "string" ? badgeDef.imageUrl.trim() : "";

  useEffect(() => {
    setImgFailed(false);
  }, [customImageUrl]);

  const iconKey = String(badgeDef?.icon || badgeDef?.id || "").toLowerCase();

  const renderCrestSymbol = () => {
    if (!earned) {
      // Mysterious padlock silhouette
      return (
        <g opacity="0.72">
          <rect x="44" y="54" width="32" height="26" rx="6" fill="#475569" stroke="#94A3B8" strokeWidth="2.5" />
          <path d="M51 54 V46 C51 39, 69 39, 69 46 V54" stroke="#94A3B8" strokeWidth="3.5" fill="none" />
          <circle cx="60" cy="66" r="3.5" fill="#CBD5E1" />
        </g>
      );
    }

    switch (iconKey) {
      case "safety-guardian":
      case "shield":
        // Winged Shield + Lantern Flame
        return (
          <g>
            <path d="M36 52 L24 44 L29 60 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
            <path d="M84 52 L96 44 L91 60 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
            <path d="M60 36 L79 43 V58 C79 71, 60 80, 60 80 C60 80, 41 71, 41 58 V43 Z" fill="#FFFDF5" stroke="#F59E0B" strokeWidth="2.5" />
            <path d="M60 46 L65 55 L60 66 L55 55 Z" fill="#E11D48" />
          </g>
        );
      case "life-protector":
      case "heart":
        // Crystal Heart & Sun Rays
        return (
          <g>
            <circle cx="60" cy="58" r="22" fill="#14B8A6" opacity="0.35" />
            <path
              d="M60 76 C60 76, 39 62, 39 48 C39 40, 48 36, 60 45 C72 36, 81 40, 81 48 C81 62, 60 76, 60 76 Z"
              fill="#E11D48"
              stroke="#FFFDF5"
              strokeWidth="2.5"
            />
            <path d="M47 46 L52 43" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case "knowledge-seeker":
      case "book":
        // Open Golden Tome + Star Spark
        return (
          <g>
            <path d="M36 46 Q48 41 60 49 Q72 41 84 46 V73 Q72 68 60 75 Q48 68 36 73 Z" fill="#FFFDF5" stroke="#F59E0B" strokeWidth="2.5" />
            <line x1="60" y1="49" x2="60" y2="75" stroke="#0F766E" strokeWidth="2" />
            <path d="M60 28 L63 35 L70 36 L65 41 L66 48 L60 44 L54 48 L55 41 L50 36 L57 35 Z" fill="#F59E0B" />
          </g>
        );
      case "voice-champion":
      case "voice":
        // Royal Bell & Sound Waves
        return (
          <g>
            <path d="M46 66 L50 45 C52 38, 68 38, 70 45 L74 66 Z" fill="#F59E0B" stroke="#FFFDF5" strokeWidth="2.2" />
            <circle cx="60" cy="70" r="4.5" fill="#E11D48" />
            <path d="M36 52 Q31 58 36 64 M84 52 Q89 58 84 64" stroke="#14B8A6" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case "equality-hero":
      case "scale":
        // Golden Balance Scales
        return (
          <g>
            <line x1="60" y1="36" x2="60" y2="76" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="40" y1="45" x2="80" y2="45" stroke="#FFFDF5" strokeWidth="3" strokeLinecap="round" />
            <path d="M40 45 L33 61 H47 Z" fill="#F59E0B" />
            <path d="M80 45 L73 61 H87 Z" fill="#F59E0B" />
            <rect x="48" y="74" width="24" height="5" rx="2.5" fill="#14B8A6" />
          </g>
        );
      case "play-privacy-star":
      case "play":
        // Sky Kite + Keyhole Shield
        return (
          <g>
            <polygon points="60,33 78,52 60,76 42,52" fill="#14B8A6" stroke="#FFFDF5" strokeWidth="2.5" />
            <rect x="53" y="49" width="14" height="12" rx="3" fill="#F59E0B" />
            <path d="M56 49 V45 C56 42, 64 42, 64 45 V49" stroke="#F59E0B" strokeWidth="2.2" />
          </g>
        );
      case "justice-master":
      case "crown":
        // Grand Crown + Jewel
        return (
          <g>
            <path d="M36 69 L39 43 L52 54 L60 36 L68 54 L81 43 L84 69 Z" fill="#F59E0B" stroke="#FFFDF5" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="60" cy="59" r="5" fill="#E11D48" />
          </g>
        );
      default:
        // Explorer Star Compass Medallion
        return (
          <g>
            <path
              d="M60 34 L66 49 L82 51 L70 61 L73 77 L60 69 L47 77 L50 61 L38 51 L54 49 Z"
              fill="#F59E0B"
              stroke="#FFFDF5"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="56" r="5" fill="#0F766E" />
          </g>
        );
    }
  };

  return (
    <motion.div
      style={{
        width: size,
        height: size * 1.12,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        filter: earned ? "drop-shadow(0 6px 14px rgba(15, 118, 110, 0.28))" : "none",
      }}
      whileHover={reduced ? {} : { scale: 1.06, rotate: earned ? [-2, 2, 0] : 0 }}
    >
      <svg viewBox="0 0 120 134" width="100%" height="100%" fill="none">
        <defs>
          <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={earned ? tier.rimA : "#64748B"} />
            <stop offset="100%" stopColor={earned ? tier.rimB : "#334155"} />
          </linearGradient>
          <radialGradient id={`${uid}-core`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={earned ? tier.coreA : "#334155"} />
            <stop offset="100%" stopColor={earned ? tier.coreB : "#1E293B"} />
          </radialGradient>
        </defs>

        {/* Decorative Bottom Ribbons */}
        <path d="M40 96 L32 126 L48 118 L56 128 L56 96 Z" fill={earned ? tier.ribbon : "#475569"} stroke="#1E293B" strokeWidth="2" />
        <path d="M80 96 L88 126 L72 118 L64 128 L64 96 Z" fill={earned ? tier.ribbon : "#475569"} stroke="#1E293B" strokeWidth="2" />

        {/* Outer Scalloped Shield / Star Crest Frame */}
        <circle cx="60" cy="58" r="46" fill={`url(#${uid}-rim)`} stroke="#1E293B" strokeWidth="2.8" />
        <circle cx="60" cy="58" r="39" fill="none" stroke="#FFFDF5" strokeWidth="1.5" strokeDasharray="4 4" opacity={earned ? 0.8 : 0.25} />
        <circle cx="60" cy="58" r="35" fill={`url(#${uid}-core)`} stroke="#1E293B" strokeWidth="2" />

        {/* Specular Metallic Highlight */}
        {earned && (
          <path d="M34 40 Q48 24 72 28" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />
        )}

        {/* Crest Symbol when no custom badge artwork is displayed */}
        {(!customImageUrl || imgFailed) && renderCrestSymbol()}
      </svg>

      {customImageUrl && !imgFailed && (
        <img
          src={customImageUrl}
          alt={badgeDef?.name || "Badge artwork"}
          onError={() => setImgFailed(true)}
          style={{
            position: "absolute",
            left: "50%",
            top: "43.28%",
            transform: "translate(-50%, -50%)",
            width: "56%",
            height: "50%",
            borderRadius: "50%",
            objectFit: "cover",
            opacity: earned ? 1 : 0.35,
            filter: earned ? "none" : "grayscale(100%)",
            pointerEvents: "none",
          }}
        />
      )}
    </motion.div>
  );
};

export default CollectibleBadge;
