import { motion, useReducedMotion } from "framer-motion";

/**
 * Distinct 3D-inspired illustrated landmarks for each EduRights Realm.
 * Avoids generic cards or CSS blobs — uses layered perspective SVG architecture.
 */
const RealmLandmark = ({ realmId = "safety-forest", locked = false, completed = false, size = 120 }) => {
  const reduced = useReducedMotion();

  const renderArt = () => {
    switch (realmId) {
      case "safety-forest":
        // Treehouse Watchtower + Golden Shield Banner
        return (
          <svg viewBox="0 0 160 150" width={size} height={size * 0.94} fill="none">
            <ellipse cx="80" cy="136" rx="56" ry="11" fill="#064E3B" opacity="0.25" />
            {/* Trunk */}
            <path d="M68 134 L72 78 H88 L92 134 Z" fill="#78350F" stroke="#451A03" strokeWidth="2.5" />
            {/* Foliage Canopy Layers */}
            <ellipse cx="54" cy="72" rx="34" ry="26" fill="#15803D" stroke="#052E16" strokeWidth="2.5" />
            <ellipse cx="106" cy="72" rx="34" ry="26" fill="#166534" stroke="#052E16" strokeWidth="2.5" />
            <ellipse cx="80" cy="52" rx="42" ry="30" fill="#22C55E" stroke="#052E16" strokeWidth="2.5" />
            {/* Wooden Watchtower Cabin */}
            <rect x="54" y="64" width="52" height="36" rx="6" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
            <polygon points="46,66 80,40 114,66" fill="#B45309" stroke="#78350F" strokeWidth="2.5" strokeLinejoin="round" />
            {/* Shield Emblem */}
            <path d="M80 71 L91 75 V84 C91 91, 80 96, 80 96 C80 96, 69 91, 69 84 V75 Z" fill="#FEF08A" stroke="#92400E" strokeWidth="2" />
            {/* Lantern Glow */}
            <circle cx="48" cy="84" r="5" fill="#FDE047" />
          </svg>
        );

      case "health-island":
        // Turquoise Lagoon + Coral Health Lighthouse & Waterfall
        return (
          <svg viewBox="0 0 160 150" width={size} height={size * 0.94} fill="none">
            {/* Water Ring */}
            <ellipse cx="80" cy="130" rx="64" ry="14" fill="#38BDF8" opacity="0.45" />
            {/* Sandy Island */}
            <path d="M24 126 Q80 96 136 126 Q80 140 24 126 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            {/* Lighthouse */}
            <path d="M64 116 L70 50 H90 L96 116 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
            <path d="M67 84 H93 L94 98 H66 Z" fill="#FB7185" />
            <path d="M69 64 H91 L92 74 H68 Z" fill="#FB7185" />
            {/* Beacon Dome */}
            <rect x="66" y="42" width="28" height="10" rx="3" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
            <path d="M68 42 Q80 24 92 42 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
            <circle cx="80" cy="36" r="8" fill="#FEF08A" opacity="0.7" />
            {/* Heart Sign */}
            <path d="M80 112 C80 112, 70 105, 70 98 C70 94, 75 92, 80 96 C85 92, 90 94, 90 98 C90 105, 80 112, 80 112 Z" fill="#E11D48" />
            {/* Palm Tree */}
            <path d="M116 118 Q122 96 114 82" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
            <path d="M114 82 Q98 76 94 86 M114 82 Q128 74 136 86 M114 82 Q116 66 126 70" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          </svg>
        );

      case "education-kingdom":
        // Sunlit Hilltop Academy Castle with Floating Book Banner
        return (
          <svg viewBox="0 0 160 150" width={size} height={size * 0.94} fill="none">
            <ellipse cx="80" cy="136" rx="58" ry="11" fill="#1E1B4B" opacity="0.22" />
            {/* Side Towers */}
            <rect x="34" y="66" width="24" height="64" rx="4" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
            <polygon points="30,66 46,42 62,66" fill="#4F46E5" stroke="#312E81" strokeWidth="2.5" />
            <rect x="102" y="66" width="24" height="64" rx="4" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
            <polygon points="98,66 114,42 130,66" fill="#4F46E5" stroke="#312E81" strokeWidth="2.5" />
            {/* Central Academy Keep */}
            <rect x="54" y="54" width="52" height="76" rx="6" fill="#FFFBEB" stroke="#92400E" strokeWidth="2.5" />
            <polygon points="48,56 80,26 112,56" fill="#E11D48" stroke="#9F1239" strokeWidth="2.5" />
            {/* Arched Doorway */}
            <path d="M68 130 V102 C68 92, 92 92, 92 102 V130 Z" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
            {/* Clock / Open Book Emblem */}
            <circle cx="80" cy="74" r="12" fill="#E0E7FF" stroke="#4338CA" strokeWidth="2.2" />
            <path d="M73 74 Q80 70 80 78 Q80 70 87 74" stroke="#4338CA" strokeWidth="2" fill="none" />
            {/* Pennant Flag */}
            <line x1="80" y1="26" x2="80" y2="10" stroke="#451A03" strokeWidth="2.5" />
            <polygon points="80,10 98,16 80,22" fill="#FACC15" />
          </svg>
        );

      case "voice-city":
        // Colorful Amphitheater Plaza & Echo Broadcast Spire
        return (
          <svg viewBox="0 0 160 150" width={size} height={size * 0.94} fill="none">
            <ellipse cx="80" cy="136" rx="58" ry="11" fill="#7C2D12" opacity="0.22" />
            {/* Amphitheater Base */}
            <path d="M26 126 Q80 98 134 126 L124 134 Q80 116 36 134 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
            {/* City Buildings */}
            <rect x="38" y="76" width="26" height="50" rx="5" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
            <rect x="96" y="72" width="26" height="54" rx="5" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
            {/* Central Echo Stage Dome */}
            <rect x="60" y="54" width="40" height="72" rx="8" fill="#FB7185" stroke="#9F1239" strokeWidth="2.5" />
            <path d="M60 56 Q80 30 100 56 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
            {/* Broadcast Waves */}
            <line x1="80" y1="34" x2="80" y2="16" stroke="#1E293B" strokeWidth="3" />
            <circle cx="80" cy="15" r="4" fill="#FACC15" />
            <path d="M68 18 Q63 14 68 10 M92 18 Q97 14 92 10" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
            {/* Stage Arch */}
            <path d="M69 126 V98 C69 89, 91 89, 91 98 V126 Z" fill="#FFFBEB" stroke="#9F1239" strokeWidth="2" />
          </svg>
        );

      case "equality-village":
        // Unity Village Cottages & Golden Scales Fountain
        return (
          <svg viewBox="0 0 160 150" width={size} height={size * 0.94} fill="none">
            <ellipse cx="80" cy="136" rx="58" ry="11" fill="#065F46" opacity="0.22" />
            {/* Left Cottage */}
            <rect x="26" y="84" width="38" height="44" rx="5" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
            <polygon points="20,86 45,62 70,86" fill="#0D9488" stroke="#115E59" strokeWidth="2.5" />
            {/* Right Cottage */}
            <rect x="96" y="84" width="38" height="44" rx="5" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
            <polygon points="90,86 115,62 140,86" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
            {/* Center Golden Scales Monument */}
            <rect x="64" y="114" width="32" height="16" rx="6" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
            <line x1="80" y1="114" x2="80" y2="48" stroke="#B45309" strokeWidth="4" />
            <line x1="56" y1="58" x2="104" y2="58" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M56 58 L48 80 H64 Z" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
            <path d="M104 58 L96 80 H112 Z" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
            <circle cx="80" cy="48" r="5" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
          </svg>
        );

      case "play-mountains":
      case "glamour-galaxy":
      return (
        <svg viewBox="0 0 120 110" width={size} height={size * 0.92} aria-hidden="true">
          <ellipse cx="60" cy="96" rx="44" ry="9" fill="#9333EA" opacity="0.22" />
          {/* Ornate Mirror Stand */}
          <rect x="46" y="78" width="28" height="12" rx="4" fill="#9333EA" stroke="#581C87" strokeWidth="2.5" />
          <rect x="56" y="64" width="8" height="16" fill="#A855F7" stroke="#581C87" strokeWidth="2" />
          {/* Glowing Magic Mirror Frame */}
          <ellipse cx="60" cy="40" rx="26" ry="30" fill="#FDE047" stroke="#B45309" strokeWidth="3.5" />
          <ellipse cx="60" cy="40" rx="20" ry="24" fill="#E0F2FE" stroke="#7E22CE" strokeWidth="2" />
          {/* Sparkle inside mirror */}
          <polygon points="60,24 63,34 73,37 63,40 60,50 57,40 47,37 57,34" fill="#FEF08A" />
          {/* Floating stars */}
          <circle cx="24" cy="26" r="4" fill="#FDE047" />
          <circle cx="96" cy="24" r="3.5" fill="#F472B6" />
          <circle cx="28" cy="64" r="3" fill="#C084FC" />
        </svg>
      );

    default:
        // Crystal Play Peak & Starlight Privacy Observatory
        return (
          <svg viewBox="0 0 160 150" width={size} height={size * 0.94} fill="none">
            <ellipse cx="80" cy="136" rx="58" ry="11" fill="#1E1B4B" opacity="0.28" />
            {/* Twin Mountains */}
            <polygon points="22,130 58,64 94,130" fill="#6366F1" stroke="#312E81" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="66,130 106,52 142,130" fill="#4F46E5" stroke="#312E81" strokeWidth="2.5" strokeLinejoin="round" />
            {/* Snow Caps */}
            <polygon points="48,82 58,64 68,82 62,78 58,84 53,78" fill="#E0E7FF" />
            <polygon points="94,74 106,52 118,74 111,70 106,77 100,70" fill="#E0E7FF" />
            {/* Observatory Dome */}
            <rect x="64" y="92" width="32" height="38" rx="6" fill="#F8FAFC" stroke="#312E81" strokeWidth="2.5" />
            <path d="M62 94 Q80 70 98 94 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
            {/* Kite / Shield Lock */}
            <rect x="73" y="106" width="14" height="12" rx="3" fill="#4F46E5" />
            <path d="M76 106 V101 C76 98, 84 98, 84 101 V106" stroke="#4F46E5" strokeWidth="2.2" />
            {/* Floating Kite */}
            <polygon points="34,32 46,42 34,54 22,42" fill="#FB7185" stroke="#9F1239" strokeWidth="2" />
            <path d="M34 54 Q30 66 38 72" stroke="#FDE047" strokeWidth="2" />
          </svg>
        );
    }
  };

  return (
    <motion.div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        filter: locked ? "grayscale(0.75) brightness(0.78)" : completed ? "drop-shadow(0 8px 18px rgba(34, 197, 94, 0.35))" : "drop-shadow(0 10px 20px rgba(15, 23, 42, 0.25))",
      }}
      animate={reduced || locked ? {} : { y: [0, -5, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
    >
      {renderArt()}
    </motion.div>
  );
};

export default RealmLandmark;
