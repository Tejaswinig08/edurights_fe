import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useGameAudio } from "../context/GameAudioContext";
import WorldBackdrop3D from "../components/game/environments/WorldBackdrop3D";
import GameHUD from "../components/game/ui/GameHUD";
import StoryQuizEngine from "../components/game/mission/StoryQuizEngine";
import { getRealmForModule } from "../data/realmConfig";

const QuizPage = () => {
  const { slug } = useParams();
  const { t } = useLanguage();
  const { sfx } = useGameAudio();
  const realm = getRealmForModule({ slug }, 0);

  return (
    <WorldBackdrop3D biome={realm.biome} className="game-shell">
      <GameHUD />
      <main className="mission-stage-wrap" style={{ maxWidth: 880 }}>
        <div style={{ marginBottom: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link
            to={`/modules/${slug}`}
            className="game-btn game-btn-ghost"
            style={{ padding: "8px 14px", fontSize: 13.5 }}
            onClick={() => sfx.playClick()}
          >
            <ArrowLeft size={15} /> {t("backToAdventureStory")}
          </Link>
          <Link
            to="/dashboard"
            className="game-btn game-btn-ghost"
            style={{ padding: "8px 14px", fontSize: 13.5 }}
            onClick={() => sfx.playClick()}
          >
            {t("backToDashboard")}
          </Link>
        </div>

        <StoryQuizEngine slug={slug} />
      </main>
    </WorldBackdrop3D>
  );
};

export default QuizPage;
