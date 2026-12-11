import { Check, Circle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function PasswordRules({ password = "" }) {
  const { t } = useLanguage();

  const rules = [
    { label: t("ruleMin"), valid: password.length >= 8 },
    { label: t("ruleUpper"), valid: /[A-Z]/.test(password) },
    { label: t("ruleLower"), valid: /[a-z]/.test(password) },
    { label: t("ruleNumber"), valid: /\d/.test(password) },
    { label: t("ruleSpecial"), valid: /[^A-Za-z0-9]/.test(password) },
  ];

  return (
    <div className="password-rules">
      <p className="rules-title">{t("passwordRulesHeading")}</p>
      <ul>
        {rules.map((rule) => (
          <li key={rule.label} className={rule.valid ? "valid" : ""}>
            {rule.valid ? <Check size={14} /> : <Circle size={12} />}
            <span>{rule.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PasswordRules;
