import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const CHARACTER_APPEARANCE = {
  aarav: {
    name: "Aarav",
    shirtA: "#0F766E",
    shirtB: "#095957",
    hair: "#1E1B4B",
    skin: "#EAB38F",
    accent: "#F59E0B",
    hairStyle: "short",
    prop: "satchel",
  },
  kabir: {
    name: "Kabir",
    shirtA: "#0284C7",
    shirtB: "#0369A1",
    hair: "#29170B",
    skin: "#DFA076",
    accent: "#14B8A6",
    hairStyle: "curly",
    prop: "book",
  },
  meera: {
    name: "Meera",
    shirtA: "#E11D48",
    shirtB: "#DC5439",
    hair: "#1E1008",
    skin: "#F0BA95",
    accent: "#F59E0B",
    hairStyle: "braids",
    prop: "none",
  },
  riya: {
    name: "Riya",
    shirtA: "#14B8A6",
    shirtB: "#2E86DE",
    hair: "#3B2314",
    skin: "#E8AE87",
    accent: "#E11D48",
    hairStyle: "bob",
    prop: "racket",
  },
  arjun: {
    name: "Arjun",
    shirtA: "#F59E0B",
    shirtB: "#D97706",
    hair: "#1E293B",
    skin: "#E19E72",
    accent: "#0F766E",
    hairStyle: "spiky",
    prop: "star",
  },
  neha: {
    name: "Neha",
    shirtA: "#0284C7",
    shirtB: "#0369A1",
    hair: "#1E1008",
    skin: "#F4BE96",
    accent: "#F59E0B",
    hairStyle: "ponytail",
    prop: "wheelchair",
  },
  sara: {
    name: "Sara",
    shirtA: "#14B8A6",
    shirtB: "#0F766E",
    hair: "#451A03",
    skin: "#F5C6A5",
    accent: "#E11D48",
    hairStyle: "long",
    prop: "none",
  },
  aanya: {
    name: "Aanya",
    shirtA: "#E11D48",
    shirtB: "#0284C7",
    hair: "#1E1B4B",
    skin: "#ECC09E",
    accent: "#14B8A6",
    hairStyle: "bun",
    prop: "tablet",
  },
  teacher: {
    name: "Ms. Asha",
    shirtA: "#0F766E",
    shirtB: "#1E293B",
    hair: "#29170B",
    skin: "#E19E72",
    accent: "#F59E0B",
    hairStyle: "bun",
    prop: "glasses",
    isAdult: true,
  },
};

/**
 * Original Illustrated Story Cast Characters with blinking, talking mouth,
 * emotions (idle | worried | sad | talking | happy | cheering | surprised),
 * and character-specific props (satchel, book, racket, wheelchair, tablet, glasses).
 */
const StoryCharacter = ({
  id = "aarav",
  state = "idle",
  size = 160,
  flip = false,
  className = "",
}) => {
  const reduced = useReducedMotion();
  const [blink, setBlink] = useState(false);
  const cfg = CHARACTER_APPEARANCE[id] || CHARACTER_APPEARANCE.aarav;

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 3200);
    return () => clearInterval(interval);
  }, [reduced]);

  const isTalking = state === "talking";
  const isSad = state === "sad" || state === "worried";
  const isHappy = state === "happy" || state === "cheering";
  const isSurprised = state === "surprised";
  const isWheelchair = cfg.prop === "wheelchair";

  const bodyAnim = reduced
    ? {}
    : state === "cheering"
    ? { y: [0, -14, 0], transition: { duration: 0.75, repeat: Infinity } }
    : isSad
    ? { y: [0, 2, 0], rotate: [-1.5, -1.5], transition: { duration: 2.2, repeat: Infinity } }
    : { y: [0, -3, 0], transition: { duration: 2.7, repeat: Infinity, ease: "easeInOut" } };

  return (
    <motion.div
      className={`character-wrapper story-character story-char-${id} ${className}`}
      style={{
        width: size,
        height: size * 1.16,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transform: flip ? "scaleX(-1)" : undefined,
        userSelect: "none",
      }}
      animate={bodyAnim}
      aria-label={`${cfg.name} (${state})`}
    >
      <svg viewBox="0 0 220 255" width="100%" height="100%" fill="none">
        <defs>
          <radialGradient id={`sc-shadow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#1E293B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="110" cy="242" rx="54" ry="11" fill={`url(#sc-shadow-${id})`} />

        {/* Wheelchair Backrest & Wheels for Neha */}
        {isWheelchair && (
          <g>
            <rect x="64" y="122" width="14" height="68" rx="6" fill="#1E293B" />
            <path d="M74 176 H146 L154 206" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="94" cy="204" r="32" fill="none" stroke="#1E293B" strokeWidth="7" />
            <circle cx="94" cy="204" r="24" fill="none" stroke="#14B8A6" strokeWidth="3" />
            <circle cx="94" cy="204" r="6" fill="#F59E0B" />
            <circle cx="152" cy="224" r="11" fill="#1E293B" />
            <circle cx="152" cy="224" r="5" fill="#F59E0B" />
          </g>
        )}

        {/* Legs (when standing) */}
        {!isWheelchair && (
          <g>
            <rect x="84" y="176" width="20" height="48" rx="9" fill="#1E293B" />
            <rect x="116" y="176" width="20" height="48" rx="9" fill="#1E293B" />
            <rect x="80" y="218" width="28" height="16" rx="8" fill={cfg.accent} stroke="#1E293B" strokeWidth="2.2" />
            <rect x="112" y="218" width="28" height="16" rx="8" fill={cfg.accent} stroke="#1E293B" strokeWidth="2.2" />
          </g>
        )}

        {/* Back Hair for Long / Braids */}
        {(cfg.hairStyle === "long" || cfg.hairStyle === "braids" || cfg.hairStyle === "bob") && (
          <path d="M66 64 C58 106, 62 128, 76 132 H144 C158 128, 162 106, 154 64 Z" fill={cfg.hair} />
        )}
        {cfg.hairStyle === "ponytail" && (
          <path d="M148 56 C174 52, 184 82, 168 104 C160 112, 150 100, 148 86 Z" fill={cfg.hair} />
        )}
        {cfg.hairStyle === "bun" && (
          <circle cx="110" cy="24" r="15" fill={cfg.hair} />
        )}

        {/* Arms */}
        <motion.path
          d="M76 126 C58 134, 52 156, 58 168"
          stroke={cfg.shirtB}
          strokeWidth="15"
          strokeLinecap="round"
          animate={reduced ? {} : isHappy ? { rotate: [-12, 22, -12], transition: { duration: 0.6, repeat: Infinity } } : {}}
        />
        <circle cx="58" cy="171" r="8.5" fill={cfg.skin} stroke="#9A5B32" strokeWidth="1.8" />

        <motion.path
          d="M144 126 C162 134, 168 156, 162 168"
          stroke={cfg.shirtB}
          strokeWidth="15"
          strokeLinecap="round"
          animate={reduced ? {} : isHappy ? { rotate: [12, -22, 12], transition: { duration: 0.6, repeat: Infinity } } : {}}
        />
        <circle cx="162" cy="171" r="8.5" fill={cfg.skin} stroke="#9A5B32" strokeWidth="1.8" />

        {/* Torso Outfit */}
        <path
          d="M76 118 C76 110, 144 110, 144 118 L149 180 C149 186, 71 186, 71 180 Z"
          fill={cfg.shirtA}
          stroke="#1E293B"
          strokeWidth="2.4"
        />
        {/* Collar / Accent Sash */}
        <path d="M90 114 L110 128 L130 114" stroke={cfg.accent} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Props */}
        {cfg.prop === "satchel" && (
          <path d="M84 116 L142 174" stroke="#B45309" strokeWidth="6" strokeLinecap="round" />
        )}
        {cfg.prop === "book" && (
          <rect x="148" y="144" width="26" height="32" rx="4" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.2" />
        )}
        {cfg.prop === "tablet" && (
          <rect x="148" y="148" width="26" height="22" rx="4" fill="#14B8A6" stroke="#1E293B" strokeWidth="2.2" />
        )}
        {cfg.prop === "racket" && (
          <g>
            <line x1="164" y1="166" x2="180" y2="142" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="185" cy="130" rx="11" ry="15" transform="rotate(28 185 130)" fill="#E0F2FE" stroke="#E11D48" strokeWidth="3" />
          </g>
        )}
        {cfg.prop === "star" && (
          <path d="M110 138 L114 146 L122 147 L116 153 L117 161 L110 157 L103 161 L104 153 L98 147 L106 146 Z" fill="#F59E0B" />
        )}

        {/* Neck & Head */}
        <rect x="102" y="96" width="16" height="16" rx="6" fill={cfg.skin} />
        <circle cx="69" cy="70" r="8" fill={cfg.skin} stroke="#9A5B32" strokeWidth="1.8" />
        <circle cx="151" cy="70" r="8" fill={cfg.skin} stroke="#9A5B32" strokeWidth="1.8" />

        {/* Face */}
        <path
          d="M72 62 C72 36, 148 36, 148 62 C148 92, 132 104, 110 104 C88 104, 72 92, 72 62 Z"
          fill={cfg.skin}
          stroke="#9A5B32"
          strokeWidth="2.2"
        />

        {/* Hair Crown */}
        <path
          d={
            cfg.hairStyle === "spiky"
              ? "M70 56 L76 30 L92 42 L106 24 L120 40 L138 28 L150 56 C138 44, 82 44, 70 56 Z"
              : "M70 58 C72 26, 148 26, 150 58 C136 42, 122 40, 110 46 C96 40, 82 42, 70 58 Z"
          }
          fill={cfg.hair}
        />

        {/* Eyebrows */}
        <path
          d={isSad ? "M84 57 Q92 60 98 54" : "M84 54 Q91 50 98 54"}
          stroke="#1E293B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d={isSad ? "M122 54 Q128 60 136 57" : "M122 54 Q129 50 136 54"}
          stroke="#1E293B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Eyes */}
        {blink ? (
          <>
            <path d="M84 68 Q91 72 98 68" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M122 68 Q129 72 136 68" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="91" cy="68" rx="6.8" ry={isSurprised ? 8.5 : 7.2} fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
            <circle cx="92" cy="68" r="4.2" fill="#1E293B" />
            <circle cx="93.5" cy="66" r="1.6" fill="#FFFFFF" />
            <ellipse cx="129" cy="68" rx="6.8" ry={isSurprised ? 8.5 : 7.2} fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
            <circle cx="128" cy="68" r="4.2" fill="#1E293B" />
            <circle cx="129.5" cy="66" r="1.6" fill="#FFFFFF" />
          </>
        )}

        {/* Teacher Glasses */}
        {cfg.prop === "glasses" && (
          <g>
            <circle cx="91" cy="68" r="11" stroke="#F59E0B" strokeWidth="2.4" />
            <circle cx="129" cy="68" r="11" stroke="#F59E0B" strokeWidth="2.4" />
            <line x1="102" y1="68" x2="118" y2="68" stroke="#F59E0B" strokeWidth="2.4" />
          </g>
        )}

        {/* Cheeks */}
        <ellipse cx="83" cy="79" rx="7" ry="4" fill="#E11D48" opacity="0.35" />
        <ellipse cx="137" cy="79" rx="7" ry="4" fill="#E11D48" opacity="0.35" />

        {/* Mouth */}
        {isTalking ? (
          <motion.ellipse
            cx="110"
            cy="89"
            rx="6"
            ry="4.5"
            fill="#7F1D1D"
            animate={reduced ? {} : { ry: [2.5, 5.8, 3, 5.2, 2.5], transition: { duration: 0.45, repeat: Infinity } }}
          />
        ) : isSad ? (
          <path d="M101 92 Q110 85 119 92" stroke="#7F1D1D" strokeWidth="2.6" strokeLinecap="round" />
        ) : isSurprised ? (
          <ellipse cx="110" cy="89" rx="4.5" ry="5.5" fill="#7F1D1D" />
        ) : (
          <path d="M101 86 Q110 94 119 86" stroke="#7F1D1D" strokeWidth="2.6" strokeLinecap="round" />
        )}
      </svg>
    </motion.div>
  );
};

export default StoryCharacter;
