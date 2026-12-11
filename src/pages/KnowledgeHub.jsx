import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, BookOpen, Library, ArrowRight, RotateCcw } from "lucide-react";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";
import { useGameAudio } from "../context/GameAudioContext";
import WorldBackdrop3D from "../components/game/environments/WorldBackdrop3D";
import GameHUD from "../components/game/ui/GameHUD";
import KnowledgeCharacter from "../components/game/characters/KnowledgeCharacter";
import CompanionCharacter from "../components/game/characters/CompanionCharacter";

const KnowledgeHub = () => {
  const { t, getArticleList, translateCategory } = useLanguage();
  const { sfx } = useGameAudio();
  const [articles, setArticles] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const fetchArticles = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError("");
      const url = activeTab === "all" ? "/knowledge" : `/knowledge?category=${activeTab}`;
      const res = await api.get(url);
      if (res.data.success) {
        setArticles(res.data.articles || []);
      } else {
        setLoadError(t("loadDataErrorMsg"));
      }
    } catch (error) {
      console.error("Failed to load knowledge hub", error);
      setLoadError(t("loadDataErrorMsg"));
    } finally {
      setLoading(false);
    }
  }, [activeTab, t]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const displayArticles = getArticleList(articles).filter((art) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      art.title?.toLowerCase().includes(q) ||
      art.content?.toLowerCase().includes(q) ||
      art.source?.toLowerCase().includes(q)
    );
  });

  const tabLabels = {
    all: t("tabAll"),
    article: t("tabStories"),
    faq: t("tabFaqs"),
    "case-study": t("tabCaseStudies"),
  };

  return (
    <WorldBackdrop3D biome="library" className="game-shell">
      <GameHUD />

      <main className="world-map-stage">
        {/* Library Welcome Header */}
        <section className="storybook-wood-panel" style={{ padding: "22px 24px", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1, minWidth: 260 }}>
              <div style={{ display: "flex", alignItems: "flex-end", marginTop: -8, marginBottom: -8 }}>
                <KnowledgeCharacter state="talking" size={96} />
                <CompanionCharacter state="curious" size={64} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#6D28D9", textTransform: "uppercase", letterSpacing: 0.7, display: "flex", alignItems: "center", gap: 6 }}>
                  <Library size={14} /> {t("vidyasLibrarySubtitle")}
                </div>
                <h1 style={{ margin: "2px 0 4px", fontSize: 28, color: "#1E1B4B" }}>{t("knowledgeHubTitle")}</h1>
                <p style={{ margin: 0, fontSize: 14.5, color: "#475569", lineHeight: 1.45 }}>{t("knowledgeHubDesc")}</p>
              </div>
            </div>

            {/* Search Input */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#FFFFFF",
                border: "2.5px solid #D97706",
                borderRadius: 16,
                padding: "8px 14px",
                minWidth: 240,
              }}
            >
              <Search size={18} color="#92400E" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("searchScrollsPlaceholder")}
                style={{
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  fontSize: 14.5,
                  fontWeight: 600,
                  color: "#1E293B",
                  width: "100%",
                }}
              />
            </div>
          </div>

          {/* Shelf Filter Tabs */}
          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            {Object.entries(tabLabels).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`game-btn ${activeTab === key ? "game-btn-purple" : "game-btn-ghost"}`}
                style={{ padding: "8px 16px", fontSize: 14 }}
                onClick={() => {
                  sfx.playClick();
                  setActiveTab(key);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        {/* Tome Grid */}
        {loading ? (
          <div className="storybook-panel" style={{ padding: 32, textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>{t("loading")}</p>
          </div>
        ) : loadError ? (
          <div className="storybook-panel" style={{ padding: 32, textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 17, color: "#B91C1C", marginBottom: 14 }}>{loadError}</p>
            <button type="button" className="game-btn game-btn-primary" onClick={fetchArticles}>
              <RotateCcw size={16} /> {t("retryBtn")}
            </button>
          </div>
        ) : (
          <div className="library-shelf-grid">
            {displayArticles.map((article) => {
              const isCaseStudyAlso =
                article.category !== "case-study" &&
                ((Array.isArray(article.secondaryCategories) && article.secondaryCategories.includes("case-study")) ||
                  (Array.isArray(article.tags) && article.tags.includes("case-study")));

              return (
              <Link
                to={`/knowledge/${article._id}`}
                key={article._id}
                className="library-tome-card"
                onClick={() => sfx.playClick()}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        textTransform: "uppercase",
                        padding: "4px 10px",
                        borderRadius: 999,
                        background: "#E0E7FF",
                        color: "#3730A3",
                      }}
                    >
                      {translateCategory(article.category)}
                    </span>
                    {isCaseStudyAlso && (
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 800,
                          textTransform: "uppercase",
                          padding: "4px 9px",
                          borderRadius: 999,
                          background: "#FEF3C7",
                          color: "#92400E",
                        }}
                      >
                        {t("caseStudyBadge")}
                      </span>
                    )}
                  </div>
                  <BookOpen size={16} color="#0F766E" />
                </div>
                <h3 style={{ margin: 0, fontSize: 18, color: "#0F172A", lineHeight: 1.3 }}>{article.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "#475569", lineHeight: 1.5, flex: 1 }}>
                  {article.content?.substring(0, 125)}...
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 6, borderTop: "1.5px dashed #FCD34D" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#92400E" }}>
                    {article.source || "EduRights Library"}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 800, color: "#0F766E" }}>
                    {t("explore")} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
              );
            })}
            {displayArticles.length === 0 && (
              <div className="storybook-panel" style={{ padding: 28, gridColumn: "1 / -1", textAlign: "center" }}>
                <p style={{ margin: 0, fontWeight: 700 }}>{t("noCategoryContent")}</p>
              </div>
            )}
          </div>
        )}
      </main>
    </WorldBackdrop3D>
  );
};

export default KnowledgeHub;
