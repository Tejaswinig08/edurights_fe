import { Component, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Lock, RotateCcw } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useGameAudio } from "../context/GameAudioContext";
import WorldBackdrop3D from "../components/game/environments/WorldBackdrop3D";
import GameHUD from "../components/game/ui/GameHUD";
import ExplorerCharacter from "../components/game/characters/ExplorerCharacter";
import EpisodeEngine from "../components/game/mission/EpisodeEngine";

const EpisodeRecoveryCard = ({ onRetry }) => {
  const { t } = useLanguage();
  return (
    <WorldBackdrop3D biome="world" className="game-shell">
      <GameHUD />
      <div style={{ maxWidth: 540, margin: "70px auto", padding: 20 }}>
        <div className="storybook-panel" style={{ padding: 28, textAlign: "center" }}>
          <ExplorerCharacter state="thinking" size={120} />
          <h2 style={{ marginTop: 10, color: "#095957" }}>{t("compassSteadyTitle")}</h2>
          <p style={{ color: "#475569", lineHeight: 1.5 }}>{t("compassSteadyDesc")}</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
            <button type="button" className="game-btn game-btn-primary" onClick={onRetry}>
              <RotateCcw size={16} /> {t("reloadEpisodeBtn")}
            </button>
            <Link to="/dashboard" className="game-btn game-btn-ghost">
              <ArrowLeft size={16} /> {t("worldMapBtn")}
            </Link>
          </div>
        </div>
      </div>
    </WorldBackdrop3D>
  );
};

class EpisodeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Episode recovery caught error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <EpisodeRecoveryCard
          onRetry={() => {
            this.setState({ hasError: false });
            if (this.props.onReset) this.props.onReset();
          }}
        />
      );
    }
    return this.props.children;
  }
}

const ModuleDetail = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const { t, getModuleTitle, formatNumber } = useLanguage();
  const { stopSpeaking } = useGameAudio();

  const [module, setModule] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lockedReqLevel, setLockedReqLevel] = useState(null);
  const [recoveryKey, setRecoveryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setLockedReqLevel(null);
    setModule(null);
    setProgress(null);

    const fetchModule = async () => {
      try {
        const res = await api.get(`/modules/${slug}`);
        if (cancelled) return;
        if (res.data?.success && res.data?.module) {
          setModule(res.data.module);
          setProgress(res.data.progress || null);
        } else {
          setError("moduleNotFound");
        }
      } catch (err) {
        if (!cancelled) {
          if (err.response?.status === 403 && err.response?.data?.code === "MODULE_LOCKED") {
            setLockedReqLevel(err.response.data.requiredLevel || 2);
          } else {
            setError("moduleNotFound");
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchModule();

    return () => {
      cancelled = true;
      stopSpeaking();
    };
  }, [slug, stopSpeaking]);

  if (loading) {
    return (
      <WorldBackdrop3D biome="world" className="game-shell">
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <ExplorerCharacter state="walking" size={160} />
          <div className="storybook-panel" style={{ padding: "14px 28px", fontFamily: "var(--font-display)", fontSize: 18 }}>
            {t("loadingModule")}
          </div>
        </div>
      </WorldBackdrop3D>
    );
  }

  if (lockedReqLevel !== null) {
    return (
      <WorldBackdrop3D biome="world" className="game-shell">
        <GameHUD />
        <div style={{ maxWidth: 540, margin: "80px auto", padding: 20 }}>
          <div className="storybook-panel" style={{ padding: 28, textAlign: "center" }}>
            <ExplorerCharacter state="thinking" size={120} />
            <h2 style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Lock size={22} /> {getModuleTitle({ slug })}
            </h2>
            <p style={{ color: "#475569" }}>
              {t("lockedModuleDesc", { level: formatNumber(lockedReqLevel) })}
            </p>
            <Link to="/dashboard" className="game-btn game-btn-primary">
              <ArrowLeft size={16} /> {t("backToDashboard")}
            </Link>
          </div>
        </div>
      </WorldBackdrop3D>
    );
  }

  if (error || !module) {
    return (
      <WorldBackdrop3D biome="world" className="game-shell">
        <GameHUD />
        <div style={{ maxWidth: 520, margin: "80px auto", padding: 20 }}>
          <div className="storybook-panel" style={{ padding: 28, textAlign: "center" }}>
            <h2>{t(error || "moduleNotFound")}</h2>
            <Link to="/dashboard" className="game-btn game-btn-primary">
              <ArrowLeft size={16} /> {t("backToDashboard")}
            </Link>
          </div>
        </div>
      </WorldBackdrop3D>
    );
  }

  const userLevel = user?.level ?? 1;
  const requiredLevel = module.requiredLevel ?? 1;
  if (user?.role !== "admin" && userLevel < requiredLevel) {
    return (
      <WorldBackdrop3D biome="world" className="game-shell">
        <GameHUD />
        <div style={{ maxWidth: 540, margin: "80px auto", padding: 20 }}>
          <div className="storybook-panel" style={{ padding: 28, textAlign: "center" }}>
            <ExplorerCharacter state="thinking" size={120} />
            <h2 style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Lock size={22} /> {getModuleTitle(module)}
            </h2>
            <p style={{ color: "#475569" }}>
              {t("lockedModuleDesc", { level: formatNumber(requiredLevel) })}
            </p>
            <Link to="/dashboard" className="game-btn game-btn-primary">
              <ArrowLeft size={16} /> {t("backToDashboard")}
            </Link>
          </div>
        </div>
      </WorldBackdrop3D>
    );
  }

  return (
    <EpisodeErrorBoundary onReset={() => setRecoveryKey((k) => k + 1)}>
      <GameHUD />
      <EpisodeEngine
        key={`${module.slug}-${recoveryKey}`}
        module={module}
        progress={progress}
        onProgressUpdated={(cp) => {
          setProgress((prev) => ({
            ...(prev || {}),
            episodeCheckpoint: cp,
          }));
        }}
        onModuleCompleted={(res) => {
          setProgress((prev) => ({
            ...(prev || {}),
            quizScore: res.score,
            completed: res.score >= 70 || Boolean(prev?.completed),
            episodeCheckpoint: null,
          }));
        }}
      />
    </EpisodeErrorBoundary>
  );
};

export default ModuleDetail;
