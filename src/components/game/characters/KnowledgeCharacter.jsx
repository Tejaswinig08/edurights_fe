import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Vidya the Wise Owl — Knowledge & Legal Wisdom Character
 * States: idle | talking | explaining | proud
 */
const KnowledgeCharacter = ({
  state = "idle",
  size = 150,
  flip = false,
  className = "",
}) => {
  const reduced = useReducedMotion();
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3800);
    return () => clearInterval(interval);
  }, [reduced]);

  const isTalking = state === "talking" || state === "explaining";
  const isProud = state === "proud";

  return (
    <motion.div
      className={`character-wrapper knowledge-character ${className}`}
      style={{
        width: size,
        height: size * 1.1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transform: flip ? "scaleX(-1)" : undefined,
        userSelect: "none",
      }}
      animate={
        reduced
          ? {}
          : isProud
          ? { y: [0, -10, 0], transition: { duration: 1, repeat: Infinity } }
          : { y: [0, -3, 0], transition: { duration: 3.1, repeat: Infinity, ease: "easeInOut" } }
      }
      aria-label={`Vidya the Wise Owl (${state})`}
    >
      <svg viewBox="0 0 200 220" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="vidyaShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="owlBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
          <linearGradient id="owlBelly" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>

        <ellipse cx="100" cy="204" rx="48" ry="10" fill="url(#vidyaShadow)" />

        {/* Wooden Perch */}
        <rect x="44" y="182" width="112" height="12" rx="6" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />

        {/* Talons */}
        <path d="M80 176 L76 186 M85 176 L85 186 M90 176 L94 186" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
        <path d="M110 176 L106 186 M115 176 L115 186 M120 176 L124 186" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />

        {/* Left Wing */}
        <motion.path
          d="M52 102 C30 116, 28 158, 52 168 C62 152, 62 118, 52 102 Z"
          fill="#5B21B6"
          stroke="#3B0764"
          strokeWidth="2.5"
          style={{ originX: "54px", originY: "110px" }}
          animate={reduced ? {} : isTalking ? { rotate: [0, -10, 0], transition: { duration: 0.7, repeat: Infinity } } : {}}
        />

        {/* Body */}
        <ellipse cx="100" cy="126" rx="50" ry="54" fill="url(#owlBody)" stroke="#3B0764" strokeWidth="2.8" />
        <ellipse cx="100" cy="134" rx="33" ry="38" fill="url(#owlBelly)" />
        {/* Feather pattern */}
        <path d="M84 124 Q90 130 96 124 M104 124 Q110 130 116 124 M92 140 Q100 146 108 140" stroke="#D97706" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

        {/* Scholarly Teal Shawl */}
        <path d="M56 104 Q100 124 144 104 L138 118 Q100 136 62 118 Z" fill="#0D9488" stroke="#115E59" strokeWidth="2" />

        {/* Right Wing holding Ancient Legal Scroll */}
        <motion.g
          style={{ originX: "146px", originY: "116px" }}
          animate={reduced ? {} : isTalking ? { rotate: [-6, 8, -6], transition: { duration: 0.8, repeat: Infinity } } : {}}
        >
          <path d="M148 102 C170 116, 172 158, 148 168 C138 152, 138 118, 148 102 Z" fill="#5B21B6" stroke="#3B0764" strokeWidth="2.5" />
          {/* Scroll */}
          <rect x="142" y="128" width="38" height="16" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
          <circle cx="142" cy="136" r="5" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
          <circle cx="180" cy="136" r="5" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
        </motion.g>

        {/* Ear Tufts & Graduation/Scholar Cap */}
        <path d="M56 54 L44 30 L74 44 Z" fill="#6D28D9" stroke="#3B0764" strokeWidth="2.5" />
        <path d="M144 54 L156 30 L126 44 Z" fill="#6D28D9" stroke="#3B0764" strokeWidth="2.5" />

        {/* Head */}
        <ellipse cx="100" cy="74" rx="44" ry="36" fill="url(#owlBody)" stroke="#3B0764" strokeWidth="2.8" />
        {/* Facial Disks */}
        <circle cx="81" cy="74" r="20" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="2" />
        <circle cx="119" cy="74" r="20" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="2" />

        {/* Eyes */}
        {blink ? (
          <>
            <path d="M71 74 Q81 79 91 74" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
            <path d="M109 74 Q119 79 129 74" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="81" cy="74" r="9.5" fill="#1E1B4B" />
            <circle cx="83.5" cy="71" r="3.4" fill="#FFFFFF" />
            <circle cx="119" cy="74" r="9.5" fill="#1E1B4B" />
            <circle cx="121.5" cy="71" r="3.4" fill="#FFFFFF" />
          </>
        )}

        {/* Golden Spectacles */}
        <circle cx="81" cy="74" r="14" stroke="#F59E0B" strokeWidth="2.8" />
        <circle cx="119" cy="74" r="14" stroke="#F59E0B" strokeWidth="2.8" />
        <line x1="95" y1="74" x2="105" y2="74" stroke="#F59E0B" strokeWidth="2.8" />

        {/* Beak */}
        <motion.path
          d="M93 84 L107 84 L100 97 Z"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="2"
          strokeLinejoin="round"
          animate={reduced ? {} : isTalking ? { scaleY: [1, 1.25, 1], transition: { duration: 0.35, repeat: Infinity } } : {}}
        />

        {/* Scholar Hat */}
        <polygon points="100,22 138,34 100,46 62,34" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <rect x="82" y="38" width="36" height="10" rx="3" fill="#334155" />
        <line x1="134" y1="35" x2="138" y2="54" stroke="#FACC15" strokeWidth="2.5" />
        <circle cx="138" cy="56" r="3.5" fill="#FACC15" />
      </svg>
    </motion.div>
  );
};

export default KnowledgeCharacter;
