import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Tara the Explorer — Original EduRights Protagonist
 * Articulated multi-layer SVG illustration with blinking, facial expressions,
 * scarf sway, and full motion states:
 * idle | walking | running | talking | pointing | thinking | celebrating | surprised | sad | waving
 */
const ExplorerCharacter = ({
  state = "idle",
  size = 180,
  flip = false,
  className = "",
}) => {
  const reduced = useReducedMotion();
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 3400);
    return () => clearInterval(interval);
  }, [reduced]);

  const isTalking = state === "talking";
  const isWalking = state === "walking";
  const isRunning = state === "running";
  const isCelebrating = state === "celebrating";
  const isWaving = state === "waving";
  const isPointing = state === "pointing";
  const isThinking = state === "thinking";
  const isSurprised = state === "surprised";
  const isSad = state === "sad";

  // Body bounce & motion variants
  const bodyAnim = reduced
    ? {}
    : isCelebrating
    ? { y: [0, -18, 0, -14, 0], rotate: [0, -3, 3, -2, 0], transition: { duration: 1.1, repeat: Infinity, repeatDelay: 0.4 } }
    : isRunning
    ? { y: [0, -8, 0, -8, 0], rotate: [4, 7, 4, 7, 4], transition: { duration: 0.42, repeat: Infinity } }
    : isWalking
    ? { y: [0, -5, 0, -5, 0], rotate: [-1.5, 1.5, -1.5], transition: { duration: 0.7, repeat: Infinity } }
    : isSad
    ? { y: [0, 2, 0], rotate: [-2, -2], transition: { duration: 2.2, repeat: Infinity } }
    : { y: [0, -3, 0], transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" } };

  // Right arm (viewer's right, character's left) animation
  const rightArmAnim = reduced
    ? {}
    : isWaving
    ? { rotate: [-18, 22, -18], transition: { duration: 0.6, repeat: Infinity } }
    : isCelebrating
    ? { rotate: [-48, -62, -48], transition: { duration: 0.5, repeat: Infinity } }
    : isPointing
    ? { rotate: [-72, -68, -72], transition: { duration: 1.2, repeat: Infinity } }
    : isThinking
    ? { rotate: [-110, -106, -110], transition: { duration: 1.6, repeat: Infinity } }
    : isRunning
    ? { rotate: [-35, 35, -35], transition: { duration: 0.42, repeat: Infinity } }
    : isWalking
    ? { rotate: [-18, 18, -18], transition: { duration: 0.7, repeat: Infinity } }
    : { rotate: [0, 4, 0], transition: { duration: 2.8, repeat: Infinity } };

  const leftArmAnim = reduced
    ? {}
    : isCelebrating
    ? { rotate: [48, 62, 48], transition: { duration: 0.5, repeat: Infinity } }
    : isRunning
    ? { rotate: [35, -35, 35], transition: { duration: 0.42, repeat: Infinity } }
    : isWalking
    ? { rotate: [18, -18, 18], transition: { duration: 0.7, repeat: Infinity } }
    : { rotate: [0, -3, 0], transition: { duration: 2.8, repeat: Infinity } };

  const leftLegAnim = reduced
    ? {}
    : isRunning
    ? { rotate: [-28, 28, -28], transition: { duration: 0.42, repeat: Infinity } }
    : isWalking
    ? { rotate: [-16, 16, -16], transition: { duration: 0.7, repeat: Infinity } }
    : {};

  const rightLegAnim = reduced
    ? {}
    : isRunning
    ? { rotate: [28, -28, 28], transition: { duration: 0.42, repeat: Infinity } }
    : isWalking
    ? { rotate: [16, -16, 16], transition: { duration: 0.7, repeat: Infinity } }
    : {};

  return (
    <motion.div
      className={`character-wrapper explorer-character ${className}`}
      style={{
        width: size,
        height: size * 1.18,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transform: flip ? "scaleX(-1)" : undefined,
        userSelect: "none",
      }}
      animate={bodyAnim}
      aria-label={`Tara the Explorer (${state})`}
    >
      <svg
        viewBox="0 0 220 260"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="taraShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="taraSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4BE96" />
            <stop offset="100%" stopColor="#E19E72" />
          </linearGradient>
          <linearGradient id="taraVest" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="taraTunic" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
          <linearGradient id="taraHair" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B2314" />
            <stop offset="100%" stopColor="#1E1008" />
          </linearGradient>
          <linearGradient id="taraScarf" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="110" cy="246" rx="52" ry="11" fill="url(#taraShadow)" />

        {/* Adventure Backpack (Behind torso) */}
        <rect x="64" y="114" width="92" height="68" rx="20" fill="#78350F" stroke="#451A03" strokeWidth="3" />
        <rect x="70" y="120" width="80" height="24" rx="12" fill="#92400E" />
        <circle cx="80" cy="132" r="4" fill="#FBBF24" />
        <circle cx="140" cy="132" r="4" fill="#FBBF24" />

        {/* Swaying Ponytail */}
        <motion.path
          d="M148 56 C178 46, 194 74, 178 102 C170 116, 154 112, 148 96 Z"
          fill="url(#taraHair)"
          stroke="#1E1008"
          strokeWidth="2.5"
          style={{ originX: "148px", originY: "64px" }}
          animate={reduced ? {} : { rotate: [-4, 6, -4], transition: { duration: 2.2, repeat: Infinity } }}
        />
        {/* Hairband */}
        <ellipse cx="148" cy="64" rx="7" ry="9" fill="#FB7185" stroke="#9F1239" strokeWidth="2" />

        {/* Legs */}
        <motion.g style={{ originX: "94px", originY: "178px" }} animate={leftLegAnim}>
          <rect x="82" y="176" width="22" height="50" rx="10" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.5" />
          {/* Boot */}
          <path d="M77 218 H106 C110 218, 112 238, 104 240 H78 C72 240, 72 222, 77 218 Z" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <rect x="76" y="233" width="32" height="6" rx="3" fill="#451A03" />
        </motion.g>

        <motion.g style={{ originX: "126px", originY: "178px" }} animate={rightLegAnim}>
          <rect x="116" y="176" width="22" height="50" rx="10" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.5" />
          {/* Boot */}
          <path d="M114 218 H143 C148 222, 148 240, 142 240 H116 C108 238, 110 218, 114 218 Z" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <rect x="112" y="233" width="32" height="6" rx="3" fill="#451A03" />
        </motion.g>

        {/* Left Arm (character's right) */}
        <motion.g style={{ originX: "76px", originY: "128px" }} animate={leftArmAnim}>
          <path d="M76 126 C58 134, 52 156, 56 170" stroke="#0F766E" strokeWidth="16" strokeLinecap="round" />
          <path d="M76 126 C58 134, 52 156, 56 170" stroke="#064E3B" strokeWidth="16" strokeLinecap="round" strokeOpacity="0.15" />
          <circle cx="56" cy="173" r="9" fill="url(#taraSkin)" stroke="#9A5B32" strokeWidth="2" />
        </motion.g>

        {/* Torso / Tunic & Explorer Vest */}
        <path
          d="M76 120 C76 112, 144 112, 144 120 L150 180 C150 186, 70 186, 70 180 Z"
          fill="url(#taraTunic)"
          stroke="#064E3B"
          strokeWidth="2.5"
        />
        {/* Vest Panels */}
        <path d="M76 118 L100 118 L96 182 L72 180 Z" fill="url(#taraVest)" stroke="#92400E" strokeWidth="2.2" />
        <path d="M144 118 L120 118 L124 182 L148 180 Z" fill="url(#taraVest)" stroke="#92400E" strokeWidth="2.2" />
        {/* Vest Pockets & Compass Emblem */}
        <rect x="78" y="152" width="15" height="16" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="1.5" />
        <circle cx="134" cy="138" r="9" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
        <path d="M134 132 L137 138 L134 144 L131 138 Z" fill="#E11D48" />
        {/* Belt & Buckle */}
        <rect x="72" y="170" width="76" height="9" rx="4" fill="#78350F" stroke="#451A03" strokeWidth="2" />
        <rect x="103" y="168" width="14" height="13" rx="3" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />

        {/* Explorer Scarf with Flowing Tail */}
        <motion.path
          d="M132 114 C162 114, 178 132, 168 148 C158 156, 142 138, 128 124 Z"
          fill="url(#taraScarf)"
          stroke="#9F1239"
          strokeWidth="2"
          style={{ originX: "130px", originY: "118px" }}
          animate={reduced ? {} : { rotate: [-5, 7, -5], transition: { duration: 2, repeat: Infinity } }}
        />
        <rect x="82" y="108" width="56" height="16" rx="8" fill="url(#taraScarf)" stroke="#9F1239" strokeWidth="2.2" />

        {/* Right Arm (Expressive arm: waves, points, thinks, celebrates) */}
        <motion.g style={{ originX: "144px", originY: "128px" }} animate={rightArmAnim}>
          <path d="M144 126 C162 134, 168 154, 165 168" stroke="#0F766E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="165" cy="171" r="9" fill="url(#taraSkin)" stroke="#9A5B32" strokeWidth="2" />
          {isPointing && (
            <circle cx="168" cy="166" r="5" fill="#FDE047" opacity="0.85" />
          )}
        </motion.g>

        {/* Neck */}
        <rect x="101" y="96" width="18" height="16" rx="6" fill="#E19E72" />

        {/* Head */}
        <g>
          {/* Ears */}
          <circle cx="67" cy="70" r="8" fill="#E19E72" stroke="#9A5B32" strokeWidth="2" />
          <circle cx="153" cy="70" r="8" fill="#E19E72" stroke="#9A5B32" strokeWidth="2" />

          {/* Hair Base */}
          <path
            d="M65 68 C62 32, 86 18, 110 18 C134 18, 158 32, 155 68 C155 82, 148 92, 142 96 L78 96 C72 92, 65 82, 65 68 Z"
            fill="url(#taraHair)"
          />

          {/* Face */}
          <path
            d="M71 62 C71 38, 149 38, 149 62 C149 92, 132 104, 110 104 C88 104, 71 92, 71 62 Z"
            fill="url(#taraSkin)"
            stroke="#9A5B32"
            strokeWidth="2.4"
          />

          {/* Rosy Cheeks */}
          <ellipse cx="83" cy="78" rx="7.5" ry="4.5" fill="#FB7185" opacity="0.35" />
          <ellipse cx="137" cy="78" rx="7.5" ry="4.5" fill="#FB7185" opacity="0.35" />

          {/* Sweeping Hair Bangs */}
          <path
            d="M69 56 C76 26, 144 26, 151 56 C140 42, 124 38, 110 46 C98 38, 82 40, 69 56 Z"
            fill="url(#taraHair)"
          />

          {/* Explorer Visor Cap / Bandana Accent */}
          <path
            d="M72 44 C78 24, 142 24, 148 44 C132 34, 88 34, 72 44 Z"
            fill="#0F766E"
            stroke="#064E3B"
            strokeWidth="2"
          />
          <circle cx="110" cy="34" r="5" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />

          {/* Eyebrows */}
          <path
            d={isSad ? "M83 56 Q91 59 98 54" : isSurprised ? "M83 50 Q91 45 98 50" : isThinking ? "M83 53 Q91 49 98 53" : "M83 54 Q91 50 98 54"}
            stroke="#29170B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d={isSad ? "M122 54 Q129 59 137 56" : isSurprised ? "M122 50 Q129 45 137 50" : isThinking ? "M122 51 Q129 47 137 51" : "M122 54 Q129 50 137 54"}
            stroke="#29170B"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Eyes (With blink & sparkle) */}
          {blink ? (
            <>
              <path d="M84 68 Q91 72 98 68" stroke="#1E1008" strokeWidth="3" strokeLinecap="round" />
              <path d="M122 68 Q129 72 136 68" stroke="#1E1008" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="91" cy="68" rx="7" ry={isSurprised ? 8.5 : 7.5} fill="#FFFFFF" stroke="#1E1008" strokeWidth="1.8" />
              <circle cx={isThinking ? 93 : 92} cy={isThinking ? 66 : 68} r="4.5" fill="#29170B" />
              <circle cx="93.5" cy="66" r="1.8" fill="#FFFFFF" />

              <ellipse cx="129" cy="68" rx="7" ry={isSurprised ? 8.5 : 7.5} fill="#FFFFFF" stroke="#1E1008" strokeWidth="1.8" />
              <circle cx={isThinking ? 131 : 128} cy={isThinking ? 66 : 68} r="4.5" fill="#29170B" />
              <circle cx="129.5" cy="66" r="1.8" fill="#FFFFFF" />
            </>
          )}

          {/* Nose */}
          <path d="M108 74 Q112 77 109 80" stroke="#B46A3E" strokeWidth="2.2" strokeLinecap="round" />

          {/* Mouth Expression */}
          {isTalking ? (
            <motion.ellipse
              cx="110"
              cy="89"
              rx="6.5"
              ry="5"
              fill="#7F1D1D"
              stroke="#450A0A"
              strokeWidth="1.5"
              animate={reduced ? {} : { ry: [2.5, 6, 3, 5.5, 2.5], transition: { duration: 0.45, repeat: Infinity } }}
            />
          ) : isSurprised ? (
            <ellipse cx="110" cy="89" rx="5" ry="6" fill="#7F1D1D" stroke="#450A0A" strokeWidth="1.5" />
          ) : isSad ? (
            <path d="M101 92 Q110 85 119 92" stroke="#7F1D1D" strokeWidth="2.8" strokeLinecap="round" />
          ) : isCelebrating ? (
            <path d="M98 85 Q110 98 122 85 Z" fill="#991B1B" stroke="#450A0A" strokeWidth="1.8" />
          ) : (
            <path d="M100 86 Q110 94 120 86" stroke="#7F1D1D" strokeWidth="2.8" strokeLinecap="round" />
          )}
        </g>

        {/* Celebration Stars */}
        {isCelebrating && !reduced && (
          <motion.g
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 0.9, repeat: Infinity }}
          >
            <path d="M36 48 L40 58 L50 60 L41 66 L43 76 L36 70 L29 76 L31 66 L22 60 L32 58 Z" fill="#FACC15" />
            <path d="M186 38 L189 46 L197 48 L190 53 L192 61 L186 56 L180 61 L182 53 L175 48 L183 46 Z" fill="#38BDF8" />
          </motion.g>
        )}
      </svg>
    </motion.div>
  );
};

export default ExplorerCharacter;
