import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, XCircle, Sparkles, ArrowUp, ArrowDown, RotateCcw } from "lucide-react";
import { useGameAudio } from "../../../context/GameAudioContext";
import { useLanguage } from "../../../context/LanguageContext";
import CompanionCharacter from "../characters/CompanionCharacter";

const buildInitialIndices = (stepsCount = 0) => {
  if (!Number.isFinite(stepsCount) || stepsCount <= 0) return [];
  if (stepsCount >= 4) {
    return [2, 0, 3, 1, ...Array.from({ length: stepsCount - 4 }, (_, i) => i + 4)];
  }
  return Array.from({ length: stepsCount }, (_, i) => stepsCount - 1 - i);
};

const MissionMiniGame = ({ miniGame, onComplete }) => {
  const { sfx } = useGameAudio();
  const { t, formatNumber } = useLanguage();
  const reduced = useReducedMotion();

  // State for "match"
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongFlash, setWrongFlash] = useState(false);

  // State for "sort"
  const [pickedIds, setPickedIds] = useState([]);
  const [wrongSortId, setWrongSortId] = useState(null);
  const [sortStatus, setSortStatus] = useState("");

  const miniGameType = miniGame?.type;
  const stepsCount = Array.isArray(miniGame?.steps) ? miniGame.steps.length : 0;

  // State for "order" (store indices so language changes preserve ordering seamlessly)
  const [orderIndices, setOrderIndices] = useState(() =>
    miniGameType === "order" ? buildInitialIndices(stepsCount) : []
  );
  const [orderChecked, setOrderChecked] = useState(false);

  const gameSignature = `${miniGameType || ""}:${miniGame?.title || ""}:${stepsCount}`;
  useEffect(() => {
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongFlash(false);
    setPickedIds([]);
    setWrongSortId(null);
    setSortStatus("");
    setOrderIndices(miniGameType === "order" ? buildInitialIndices(stepsCount) : []);
    setOrderChecked(false);
  }, [gameSignature, miniGameType, stepsCount]);

  if (!miniGame) return null;

  // =====================================
  // TYPE 1: MATCH PAIRS
  // =====================================
  if (miniGame.type === "match") {
    const pairs = miniGame.pairs || [];
    // Deterministic right-hand order
    const rightItems = [...pairs].sort((a, b) => String(a?.right || "").localeCompare(String(b?.right || "")));
    const allMatched = matchedIds.length === pairs.length;

    const handleRightClick = (pairId) => {
      if (!selectedLeft || matchedIds.includes(pairId)) return;
      if (selectedLeft === pairId) {
        sfx.playCorrect();
        const next = [...matchedIds, pairId];
        setMatchedIds(next);
        setSelectedLeft(null);
        if (next.length === pairs.length && onComplete) {
          onComplete();
        }
      } else {
        sfx.playWrong();
        setWrongFlash(true);
        setTimeout(() => setWrongFlash(false), 500);
        setSelectedLeft(null);
      }
    };

    return (
      <div className="storybook-panel" style={{ padding: 22 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 21, color: "#064E3B" }}>{miniGame.title}</h3>
            <p style={{ margin: "4px 0 0", fontSize: 14, color: "#475569" }}>{miniGame.instruction}</p>
          </div>
          <CompanionCharacter state={allMatched ? "cheering" : wrongFlash ? "oops" : "curious"} size={66} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {pairs.map((p) => {
              const isDone = matchedIds.includes(p.id);
              const isSel = selectedLeft === p.id;
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  disabled={isDone}
                  whileTap={reduced ? {} : { scale: 0.97 }}
                  onClick={() => {
                    sfx.playClick();
                    setSelectedLeft(p.id);
                  }}
                  style={{
                    textAlign: "left",
                    padding: "12px 14px",
                    borderRadius: 16,
                    border: `2.5px solid ${isDone ? "#16A34A" : isSel ? "#F59E0B" : "#CBD5E1"}`,
                    background: isDone ? "#DCFCE7" : isSel ? "#FEF3C7" : "#FFFFFF",
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: isDone ? "default" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <span>{p.left}</span>
                  {isDone && <CheckCircle2 size={18} color="#16A34A" />}
                </motion.button>
              );
            })}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {rightItems.map((p) => {
              const isDone = matchedIds.includes(p.id);
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  disabled={isDone || !selectedLeft}
                  whileTap={reduced ? {} : { scale: 0.97 }}
                  onClick={() => handleRightClick(p.id)}
                  style={{
                    textAlign: "left",
                    padding: "12px 14px",
                    borderRadius: 16,
                    border: `2.5px solid ${isDone ? "#16A34A" : selectedLeft ? "#0284C7" : "#E2E8F0"}`,
                    background: isDone ? "#DCFCE7" : selectedLeft ? "#F0F9FF" : "#F8FAFC",
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: isDone || !selectedLeft ? "default" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <span>{p.right}</span>
                  {isDone && <CheckCircle2 size={18} color="#16A34A" />}
                </motion.button>
              );
            })}
          </div>
        </div>

        {allMatched && (
          <div style={{ marginTop: 16, padding: "10px 14px", borderRadius: 14, background: "#DCFCE7", color: "#14532D", fontWeight: 800, display: "flex", alignItems: "center", gap: 8 }}>
            <Sparkles size={18} /> {t("allMatchedFeedback")}
          </div>
        )}
      </div>
    );
  }

  // =====================================
  // TYPE 2: SORT GOOD HABITS / SAFE CHOICES
  // =====================================
  if (miniGame.type === "sort") {
    const items = miniGame.items || [];
    const totalGood = items.filter((i) => i.good).length;
    const allGoodPicked = pickedIds.length === totalGood;

    const handlePick = (item) => {
      if (pickedIds.includes(item.id)) return;
      if (item.good) {
        sfx.playCorrect();
        const next = [...pickedIds, item.id];
        setPickedIds(next);
        setWrongSortId(null);
        setSortStatus("good");
        if (next.length === totalGood && onComplete) {
          onComplete();
        }
      } else {
        sfx.playWrong();
        setWrongSortId(item.id);
        setSortStatus("bad");
      }
    };

    return (
      <div className="storybook-panel" style={{ padding: 22 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 21, color: "#064E3B" }}>{miniGame.title}</h3>
            <p style={{ margin: "4px 0 0", fontSize: 14, color: "#475569" }}>
              {miniGame.instruction} ({formatNumber(pickedIds.length)}/{formatNumber(totalGood)})
            </p>
          </div>
          <CompanionCharacter state={allGoodPicked ? "cheering" : wrongSortId ? "oops" : "curious"} size={66} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12 }}>
          {items.map((item) => {
            const picked = pickedIds.includes(item.id);
            const isWrongPicked = wrongSortId === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={reduced ? {} : { y: -2 }}
                whileTap={reduced ? {} : { scale: 0.97 }}
                onClick={() => handlePick(item)}
                style={{
                  padding: "14px 16px",
                  borderRadius: 16,
                  border: `2.5px solid ${picked ? "#16A34A" : isWrongPicked ? "#E11D48" : "#CBD5E1"}`,
                  background: picked ? "#DCFCE7" : isWrongPicked ? "#FFE4E6" : "#FFFFFF",
                  fontWeight: 700,
                  fontSize: 14.5,
                  textAlign: "left",
                  cursor: picked ? "default" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                <span>{item.label}</span>
                {picked && <CheckCircle2 size={18} color="#16A34A" />}
                {isWrongPicked && <XCircle size={18} color="#E11D48" />}
              </motion.button>
            );
          })}
        </div>

        {sortStatus && (
          <div
            style={{
              marginTop: 14,
              padding: "10px 14px",
              borderRadius: 14,
              background: allGoodPicked ? "#DCFCE7" : "#FEF3C7",
              color: allGoodPicked ? "#14532D" : "#78350F",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            {sortStatus === "good" ? t("greatPickFeedback") : t("wrongPickFeedback")}
          </div>
        )}
      </div>
    );
  }

  // =====================================
  // TYPE 3: ORDER STEPS
  // =====================================
  const targetSteps = miniGame.steps || [];
  const activeIndices =
    orderIndices.length === targetSteps.length ? orderIndices : buildInitialIndices(targetSteps);
  const isOrderCorrect =
    activeIndices.length === targetSteps.length &&
    activeIndices.every((stepIdx, pos) => stepIdx === pos);

  const moveStep = (index, dir) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= activeIndices.length) return;
    sfx.playClick();
    const copy = [...activeIndices];
    const tmp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = tmp;
    setOrderIndices(copy);
    setOrderChecked(false);
  };

  return (
    <div className="storybook-panel" style={{ padding: 22 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 21, color: "#064E3B" }}>{miniGame.title}</h3>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "#475569" }}>{miniGame.instruction}</p>
        </div>
        <CompanionCharacter state={orderChecked && isOrderCorrect ? "cheering" : "curious"} size={66} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {activeIndices.map((stepIdx, i) => {
          const stepText = targetSteps[stepIdx] || "";
          return (
          <div
            key={stepIdx}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              padding: "12px 14px",
              borderRadius: 16,
              border: `2.5px solid ${orderChecked && stepIdx === i ? "#16A34A" : "#CBD5E1"}`,
              background: orderChecked && stepIdx === i ? "#DCFCE7" : "#FFFFFF",
              fontWeight: 700,
              fontSize: 14.5,
            }}
          >
            <span>
              <strong style={{ color: "#0F766E", marginRight: 8 }}>{formatNumber(i + 1)}.</strong>
              {stepText}
            </span>
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                className="hud-icon-btn"
                disabled={i === 0}
                onClick={() => moveStep(i, -1)}
                aria-label={t("moveUpLabel")}
              >
                <ArrowUp size={16} />
              </button>
              <button
                type="button"
                className="hud-icon-btn"
                disabled={i === activeIndices.length - 1}
                onClick={() => moveStep(i, 1)}
                aria-label={t("moveDownLabel")}
              >
                <ArrowDown size={16} />
              </button>
            </div>
          </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "center", flexWrap: "wrap" }}>
        <button
          type="button"
          className="game-btn game-btn-primary"
          onClick={() => {
            setOrderChecked(true);
            if (isOrderCorrect) {
              sfx.playCorrect();
              if (onComplete) onComplete();
            } else {
              sfx.playWrong();
            }
          }}
        >
          {t("checkOrderBtn")}
        </button>
        <button
          type="button"
          className="game-btn game-btn-ghost"
          onClick={() => {
            sfx.playClick();
            setOrderIndices(targetSteps.map((_, idx) => targetSteps.length - 1 - idx));
            setOrderChecked(false);
          }}
        >
          <RotateCcw size={15} /> {t("resetBtn")}
        </button>
        {orderChecked && (
          <span style={{ fontWeight: 800, color: isOrderCorrect ? "#15803D" : "#B45309", fontSize: 14 }}>
            {isOrderCorrect ? t("perfectOrderFeedback") : t("almostOrderFeedback")}
          </span>
        )}
      </div>
    </div>
  );
};

export default MissionMiniGame;
