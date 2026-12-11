import { useLanguage } from "../context/LanguageContext";
import CollectibleBadge from "./game/ui/CollectibleBadge";
import { matchCatalogBadge } from "../data/badgeCatalog";

const BadgeShowcase = ({ badges = [] }) => {
  const { t, getBadgeName } = useLanguage();

  if (!badges || badges.length === 0) {
    return (
      <div className="empty-state">
        <p>{t("noBadgesEarned")}</p>
      </div>
    );
  }

  return (
    <div className="badges-row">
      {badges.map((badge, idx) => {
        const def = matchCatalogBadge(badge.name) || { id: `custom-${idx}`, tier: "gold" };
        return (
          <div key={idx} className="badge-item" style={{ background: "#FFFDF5", border: "2px solid #FDE68A" }}>
            <CollectibleBadge badgeDef={def} earned size={74} />
            <span className="badge-name" style={{ color: "#1E293B" }}>{getBadgeName(badge.name)}</span>
          </div>
        );
      })}
    </div>
  );
};

export default BadgeShowcase;
