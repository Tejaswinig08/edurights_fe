import { useCallback, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, BookOpen, RotateCcw, Volume2, VolumeX } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";
import { useGameAudio } from "../context/GameAudioContext";
import { formatVoiceUnavailableMessage } from "../data/characterVoices";
import WorldBackdrop3D from "../components/game/environments/WorldBackdrop3D";
import GameHUD from "../components/game/ui/GameHUD";
import KnowledgeCharacter from "../components/game/characters/KnowledgeCharacter";

const KnowledgeArticlePage = () => {
  const { id } = useParams();
  const { language, t, getArticle, translateCategory } = useLanguage();
  const { sfx, speak, stopSpeaking, isSpeaking } = useGameAudio();
  const [rawArticle, setRawArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [voiceNotice, setVoiceNotice] = useState(null);

  const fetchArticle = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError("");
      const res = await api.get(`/knowledge/${id}`);
      if (res.data.success) {
        setRawArticle(res.data.article);
      } else {
        setLoadError(t("articleNotFound"));
      }
    } catch (err) {
      console.error("Failed to load article", err);
      setLoadError(err.response?.status === 404 ? t("articleNotFound") : t("loadDataErrorMsg"));
    } finally {
      setLoading(false);
    }
  }, [id, t]);

  useEffect(() => {
    fetchArticle();
  }, [fetchArticle]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [id, language, stopSpeaking]);

  const article = getArticle(rawArticle);
  const activeVoiceNotice = voiceNotice?.lang === language ? voiceNotice.message : "";

  const handleReadArticle = () => {
    sfx.playClick();
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    const speechText = [article?.title, article?.content].filter(Boolean).join(". ");
    if (!speechText) return;
    speak(speechText, language, "vidya", {
      force: true,
      onStarted: () => setVoiceNotice(null),
      onUnavailable: (info) => {
        const msg = formatVoiceUnavailableMessage(t, language, info?.targetLocale);
        setVoiceNotice({ lang: language, message: msg });
        toast.error(msg);
      },
    });
  };

  return (
    <WorldBackdrop3D biome="library" className="game-shell">
      <GameHUD />

      <main className="mission-stage-wrap" style={{ maxWidth: 860 }}>
        <div style={{ marginBottom: 16 }}>
          <Link
            to="/knowledge"
            className="game-btn game-btn-ghost"
            style={{ padding: "8px 14px", fontSize: 13.5 }}
            onClick={() => sfx.playClick()}
          >
            <ArrowLeft size={16} /> {t("backToKnowledgeHub")}
          </Link>
        </div>

        {loading ? (
          <div className="storybook-panel" style={{ padding: 32, textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>{t("loadingArticle")}</p>
          </div>
        ) : loadError ? (
          <div className="storybook-panel" style={{ padding: 32, textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#B91C1C", marginBottom: 14 }}>{loadError}</p>
            <button type="button" className="game-btn game-btn-primary" onClick={fetchArticle}>
              <RotateCcw size={16} /> {t("retryBtn")}
            </button>
          </div>
        ) : !article ? (
          <div className="storybook-panel" style={{ padding: 32, textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>{t("articleNotFound")}</p>
          </div>
        ) : (
          <article className="storybook-panel" style={{ padding: "30px 32px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap", borderBottom: "2.5px dashed #FCD34D", paddingBottom: 18, marginBottom: 20 }}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "4px 12px",
                      borderRadius: 999,
                      background: "#E0E7FF",
                      color: "#3730A3",
                      fontSize: 12,
                      fontWeight: 800,
                      textTransform: "uppercase",
                    }}
                  >
                    <BookOpen size={13} /> {translateCategory(article.category)}
                  </span>
                  {article.category !== "case-study" &&
                    ((Array.isArray(article.secondaryCategories) && article.secondaryCategories.includes("case-study")) ||
                      (Array.isArray(article.tags) && article.tags.includes("case-study"))) && (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          padding: "4px 12px",
                          borderRadius: 999,
                          background: "#FEF3C7",
                          color: "#92400E",
                          fontSize: 12,
                          fontWeight: 800,
                          textTransform: "uppercase",
                        }}
                      >
                        {t("caseStudyBadge")}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className={`hud-icon-btn ${isSpeaking ? "active" : ""}`}
                    onClick={handleReadArticle}
                    title={isSpeaking ? t("stopReadingLabel") : t("readAloudLabel")}
                    aria-label={isSpeaking ? t("stopReadingLabel") : t("readAloudLabel")}
                  >
                    {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                </div>
                <h1 style={{ margin: "0 0 8px", fontSize: 29, color: "#0F172A", lineHeight: 1.25 }}>
                  {article.title}
                </h1>
                {article.source && (
                  <p style={{ margin: 0, fontSize: 13.5, fontWeight: 700, color: "#0F766E" }}>
                    {t("sourceLabel")} {article.source}
                  </p>
                )}
                {activeVoiceNotice && (
                  <p
                    role="status"
                    style={{
                      margin: "10px 0 0",
                      padding: "8px 12px",
                      borderRadius: 10,
                      background: "#FEF3C7",
                      border: "1.5px solid #F59E0B",
                      color: "#92400E",
                      fontSize: 13,
                      fontWeight: 600,
                      lineHeight: 1.45,
                    }}
                  >
                    {activeVoiceNotice}
                  </p>
                )}
              </div>
              <KnowledgeCharacter state="proud" size={92} />
            </div>

            <div style={{ fontSize: 16.5, lineHeight: 1.75, color: "#1E293B" }}>
              {article.content?.split("\n").map((p, i) => (
                <p key={i} style={{ margin: "0 0 14px" }}>
                  {p}
                </p>
              ))}
            </div>

            {article.sourceUrl && (
              <div style={{ marginTop: 22 }}>
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="game-btn game-btn-primary"
                >
                  <ExternalLink size={16} />
                  <span>{t("readOriginalSource")}</span>
                </a>
              </div>
            )}

            {article.tags && article.tags.length > 0 && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20, paddingTop: 16, borderTop: "1.5px solid #E2E8F0" }}>
                {article.tags.map((tag, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "4px 12px",
                      borderRadius: 999,
                      background: "#F1F5F9",
                      color: "#475569",
                      fontSize: 12.5,
                      fontWeight: 700,
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        )}
      </main>
    </WorldBackdrop3D>
  );
};

export default KnowledgeArticlePage;
