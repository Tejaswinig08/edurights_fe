import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Pip the Star-Fox — Original Animated Animal Companion
 * Expressive states: idle | happy | curious | cheering | oops | talking | sleeping
 */
const CompanionCharacter = ({
  state = "idle",
  size = 115,
  flip = false,
  className = "",
}) => {
  const reduced = useReducedMotion();
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (reduced || state === "sleeping") return;
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 130);
    }, 2900);
    return () => clearInterval(interval);
  }, [reduced, state]);

  const isCheering = state === "cheering" || state === "happy";
  const isCurious = state === "curious";
  const isOops = state === "oops";
  const isTalking = state === "talking";
  const isSleeping = state === "sleeping";

  const bodyAnim = reduced
    ? {}
    : isCheering
    ? { y: [0, -14, 0, -10, 0], rotate: [0, -5, 5, 0], transition: { duration: 0.9, repeat: Infinity } }
    : isOops
    ? { x: [-3, 3, -3, 0], rotate: [-4, 4, -2, 0], transition: { duration: 0.5, repeat: Infinity, repeatDelay: 1.5 } }
    : isCurious
    ? { rotate: [0, 8, 0], y: [0, -4, 0], transition: { duration: 1.8, repeat: Infinity } }
    : { y: [0, -3, 0], transition: { duration: 2.3, repeat: Infinity, ease: "easeInOut" } };

  return (
    <motion.div
      className={`character-wrapper companion-character ${className}`}
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transform: flip ? "scaleX(-1)" : undefined,
        userSelect: "none",
      }}
      animate={bodyAnim}
      aria-label={`Pip the Star-Fox Companion (${state})`}
    >
      <svg viewBox="0 0 180 180" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="pipShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pipFur" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="pipCream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>

        <ellipse cx="88" cy="166" rx="44" ry="9" fill="url(#pipShadow)" />

        {/* Wagging Fluffy Tail */}
        <motion.g
          style={{ originX: "118px", originY: "136px" }}
          animate={
            reduced
              ? {}
              : {
                  rotate: isCheering ? [-14, 18, -14] : [-6, 8, -6],
                  transition: { duration: isCheering ? 0.35 : 1.4, repeat: Infinity },
                }
          }
        >
          <path
            d="M116 138 C148 136, 168 106, 152 86 C138 72, 118 92, 114 126 Z"
            fill="url(#pipFur)"
            stroke="#9A3412"
            strokeWidth="2.5"
          />
          <path
            d="M148 87 C158 92, 160 105, 148 112 C142 104, 141 94, 148 87 Z"
            fill="#FFFBEB"
          />
        </motion.g>

        {/* Body */}
        <ellipse cx="88" cy="130" rx="34" ry="30" fill="url(#pipFur)" stroke="#9A3412" strokeWidth="2.5" />
        {/* Chest Cream Patch */}
        <ellipse cx="88" cy="134" rx="20" ry="22" fill="url(#pipCream)" />

        {/* Explorer Bandana */}
        <path
          d="M58 110 Q88 124 118 110 L110 124 Q88 134 66 124 Z"
          fill="#0EA5E9"
          stroke="#0369A1"
          strokeWidth="2"
        />
        <circle cx="88" cy="122" r="5" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />

        {/* Paws */}
        <ellipse cx="70" cy="157" rx="10" ry="7" fill="#7C2D12" />
        <ellipse cx="106" cy="157" rx="10" ry="7" fill="#7C2D12" />
        {/* Front Arms */}
        <motion.ellipse
          cx="58"
          cy="132"
          rx="9"
          ry="14"
          fill="url(#pipFur)"
          stroke="#9A3412"
          strokeWidth="2"
          animate={reduced ? {} : isCheering ? { rotate: [-25, 20, -25], transition: { duration: 0.4, repeat: Infinity } } : {}}
        />
        <motion.ellipse
          cx="118"
          cy="132"
          rx="9"
          ry="14"
          fill="url(#pipFur)"
          stroke="#9A3412"
          strokeWidth="2"
          animate={reduced ? {} : isCheering ? { rotate: [25, -20, 25], transition: { duration: 0.4, repeat: Infinity } } : {}}
        />

        {/* Head & Ears */}
        <g>
          {/* Left Ear */}
          <motion.g
            style={{ originX: "60px", originY: "56px" }}
            animate={reduced ? {} : isCurious ? { rotate: [-8, 4, -8], transition: { duration: 1.5, repeat: Infinity } } : {}}
          >
            <path d="M46 64 L40 22 L76 46 Z" fill="url(#pipFur)" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M51 58 L47 32 L68 48 Z" fill="#FDE68A" />
          </motion.g>
          {/* Right Ear */}
          <motion.g
            style={{ originX: "116px", originY: "56px" }}
            animate={reduced ? {} : isCurious ? { rotate: [6, -6, 6], transition: { duration: 1.5, repeat: Infinity } } : {}}
          >
            <path d="M130 64 L136 22 L100 46 Z" fill="url(#pipFur)" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M125 58 L129 32 L108 48 Z" fill="#FDE68A" />
          </motion.g>

          {/* Head Shape */}
          <path
            d="M44 76 C44 46, 132 46, 132 76 C132 104, 110 116, 88 116 C66 116, 44 104, 44 76 Z"
            fill="url(#pipFur)"
            stroke="#9A3412"
            strokeWidth="2.5"
          />

          {/* White Cheek Fur */}
          <path
            d="M47 84 C58 76, 76 84, 88 94 C100 84, 118 76, 129 84 C124 106, 106 114, 88 114 C70 114, 52 106, 47 84 Z"
            fill="#FFFBEB"
          />

          {/* Forehead Star */}
          <path d="M88 54 L91 61 L98 62 L92 66 L94 73 L88 69 L82 73 L84 66 L78 62 L85 61 Z" fill="#FDE047" />

          {/* Eyes */}
          {blink || isSleeping ? (
            <>
              <path d="M63 77 Q70 82 77 77" stroke="#431407" strokeWidth="3" strokeLinecap="round" />
              <path d="M99 77 Q106 82 113 77" stroke="#431407" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="70" cy="77" r="7.5" fill="#1E293B" />
              <circle cx="72" cy="74.5" r="2.8" fill="#FFFFFF" />
              <circle cx="67.5" cy="79.5" r="1.3" fill="#FFFFFF" />

              <circle cx="106" cy="77" r="7.5" fill="#1E293B" />
              <circle cx="108" cy="74.5" r="2.8" fill="#FFFFFF" />
              <circle cx="103.5" cy="79.5" r="1.3" fill="#FFFFFF" />
            </>
          )}

          {/* Nose */}
          <ellipse cx="88" cy="91" rx="6" ry="4.2" fill="#1E293B" />
          <ellipse cx="89.5" cy="90" rx="2" ry="1" fill="#94A3B8" />

          {/* Mouth */}
          {isTalking ? (
            <motion.ellipse
              cx="88"
              cy="101"
              rx="5"
              ry="4"
              fill="#991B1B"
              animate={reduced ? {} : { ry: [2, 5, 2], transition: { duration: 0.4, repeat: Infinity } }}
            />
          ) : isOops ? (
            <circle cx="88" cy="101" r="4" fill="#991B1B" />
          ) : (
            <path d="M80 99 Q88 106 96 99" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </motion.div>
  );
};

export default CompanionCharacter;
