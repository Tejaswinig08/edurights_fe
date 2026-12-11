import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Gloop the Puzzle Sprite — Playful Challenge & Quiz Gate Guardian
 * States: idle | challenging | clapping | surprised | teasing
 */
const ChallengeCharacter = ({
  state = "idle",
  size = 145,
  flip = false,
  className = "",
}) => {
  const reduced = useReducedMotion();
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 120);
    }, 3100);
    return () => clearInterval(interval);
  }, [reduced]);

  const isChallenging = state === "challenging";
  const isClapping = state === "clapping";
  const isSurprised = state === "surprised";
  const isTeasing = state === "teasing";

  return (
    <motion.div
      className={`character-wrapper challenge-character ${className}`}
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
          : isClapping
          ? { y: [0, -16, 0], rotate: [-4, 4, -4], transition: { duration: 0.7, repeat: Infinity } }
          : { y: [0, -9, 0], transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" } }
      }
      aria-label={`Gloop the Puzzle Sprite (${state})`}
    >
      <svg viewBox="0 0 200 220" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="gloopShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4338CA" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#4338CA" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gloopBody" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="65%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </radialGradient>
        </defs>

        <ellipse cx="100" cy="204" rx="42" ry="9" fill="url(#gloopShadow)" />

        {/* Orbiting Question Sparkle */}
        {!reduced && (
          <motion.g
            animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <circle cx="34" cy="96" r="6" fill="#FACC15" />
            <circle cx="166" cy="86" r="5" fill="#38BDF8" />
          </motion.g>
        )}

        {/* Sprite Arms */}
        <motion.path
          d="M52 126 C28 118, 22 96, 36 86"
          stroke="#7C3AED"
          strokeWidth="14"
          strokeLinecap="round"
          animate={reduced ? {} : isClapping || isChallenging ? { rotate: [-14, 18, -14], transition: { duration: 0.45, repeat: Infinity } } : {}}
        />
        <motion.path
          d="M148 126 C172 118, 178 96, 164 86"
          stroke="#7C3AED"
          strokeWidth="14"
          strokeLinecap="round"
          animate={reduced ? {} : isClapping || isChallenging ? { rotate: [14, -18, 14], transition: { duration: 0.45, repeat: Infinity } } : {}}
        />
        <circle cx="36" cy="84" r="8" fill="#DDD6FE" stroke="#5B21B6" strokeWidth="2" />
        <circle cx="164" cy="84" r="8" fill="#DDD6FE" stroke="#5B21B6" strokeWidth="2" />

        {/* Cloud-Sprite Body */}
        <path
          d="M54 118 C46 82, 72 60, 100 60 C128 60, 154 82, 146 118 C158 140, 144 176, 118 176 C108 184, 92 184, 82 176 C56 176, 42 140, 54 118 Z"
          fill="url(#gloopBody)"
          stroke="#4C1D95"
          strokeWidth="2.8"
        />
        {/* Belly Star Emblem */}
        <path d="M100 134 L105 144 L116 146 L108 153 L110 164 L100 158 L90 164 L92 153 L84 146 L95 144 Z" fill="#FDE047" />

        {/* Jester Puzzle Hat */}
        <path d="M62 72 C52 40, 32 38, 28 52 C42 58, 50 66, 62 72 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="2" />
        <path d="M138 72 C148 40, 168 38, 172 52 C158 58, 150 66, 138 72 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
        <path d="M62 72 Q100 40 138 72 Q100 62 62 72 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        <circle cx="28" cy="52" r="5" fill="#FDE047" stroke="#B45309" strokeWidth="1.5" />
        <circle cx="172" cy="52" r="5" fill="#FDE047" stroke="#B45309" strokeWidth="1.5" />

        {/* Eyes */}
        {blink ? (
          <>
            <path d="M74 102 Q82 106 90 102" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
            <path d="M110 102 Q118 106 126 102" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="82" cy="100" rx="8.5" ry={isSurprised ? 10.5 : 9} fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2" />
            <circle cx="83" cy="100" r="4.8" fill="#1E1B4B" />
            <circle cx="85" cy="98" r="1.8" fill="#FFFFFF" />

            <ellipse cx="118" cy="100" rx="8.5" ry={isSurprised ? 10.5 : 9} fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2" />
            <circle cx="117" cy="100" r="4.8" fill="#1E1B4B" />
            <circle cx="119" cy="98" r="1.8" fill="#FFFFFF" />
          </>
        )}

        {/* Cheeks */}
        <ellipse cx="68" cy="112" rx="6" ry="3.5" fill="#FB7185" opacity="0.5" />
        <ellipse cx="132" cy="112" rx="6" ry="3.5" fill="#FB7185" opacity="0.5" />

        {/* Mouth */}
        {isSurprised ? (
          <ellipse cx="100" cy="120" rx="6" ry="7" fill="#311042" />
        ) : isTeasing ? (
          <path d="M86 118 Q100 128 114 114" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        ) : (
          <path d="M86 116 Q100 130 114 116 Z" fill="#FDE047" stroke="#311042" strokeWidth="2" />
        )}
      </svg>
    </motion.div>
  );
};

export default ChallengeCharacter;
