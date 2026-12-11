import { AnimatePresence, motion } from "framer-motion";
import { CHARACTER_META } from "../../../data/characterMeta";
import ExplorerCharacter from "./ExplorerCharacter";
import CompanionCharacter from "./CompanionCharacter";
import KnowledgeCharacter from "./KnowledgeCharacter";
import ChallengeCharacter from "./ChallengeCharacter";
import StoryCharacter from "./StoryCharacter";

const CORE_CHARACTERS = new Set(["tara", "pip", "vidya", "gloop"]);

export const CharacterPortrait = ({ character = "tara", state = "idle", size = 64 }) => {
  const accent = CHARACTER_META[character]?.accent || "#0F766E";
  return (
    <div
      className={`character-portrait portrait-${character}`}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        background: "radial-gradient(circle at 35% 30%, #FFFDF5, #BAE6FD)",
        border: `3px solid ${accent}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow: "0 4px 12px rgba(15, 23, 42, 0.16)",
      }}
    >
      <div style={{ transform: "scale(1.18) translateY(8%)" }}>
        {character === "tara" && <ExplorerCharacter state={state} size={size * 0.95} />}
        {character === "pip" && <CompanionCharacter state={state} size={size * 0.95} />}
        {character === "vidya" && <KnowledgeCharacter state={state} size={size * 0.95} />}
        {character === "gloop" && <ChallengeCharacter state={state} size={size * 0.95} />}
        {!CORE_CHARACTERS.has(character) && <StoryCharacter id={character} state={state} size={size * 0.95} />}
      </div>
    </div>
  );
};

const CharacterStage = ({
  character = "tara",
  state = "idle",
  size = 180,
  flip = false,
  className = "",
}) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={character}
        initial={{ opacity: 0, y: 18, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.94 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ display: "inline-flex", alignItems: "flex-end" }}
      >
        {character === "tara" && <ExplorerCharacter state={state} size={size} flip={flip} className={className} />}
        {character === "pip" && <CompanionCharacter state={state} size={size} flip={flip} className={className} />}
        {character === "vidya" && <KnowledgeCharacter state={state} size={size} flip={flip} className={className} />}
        {character === "gloop" && <ChallengeCharacter state={state} size={size} flip={flip} className={className} />}
        {!CORE_CHARACTERS.has(character) && (
          <StoryCharacter id={character} state={state} size={size} flip={flip} className={className} />
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default CharacterStage;
