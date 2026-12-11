import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, CheckCircle2, AlertTriangle, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

import AuthShell from "../components/AuthShell";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";

function ForgotPassword() {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sent | unconfigured

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError(t("emailRequired"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError(t("validEmail"));
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await api.post("/auth/forgot-password", {
        email: trimmed,
        language,
      });
      if (res.data?.emailConfigured === false) {
        setStatus("unconfigured");
        return;
      }
      setStatus("sent");
      toast.success(t("resetLinkSent"));
    } catch (err) {
      if (err.response?.data?.code === "EMAIL_NOT_CONFIGURED") {
        setStatus("unconfigured");
      } else if (!err.response) {
        toast.error(t("serverErrorMsg"));
      } else {
        toast.error(err.response?.data?.message || t("somethingWrong"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      mode="forgot"
      title={t("forgotPasswordTitle")}
      subtitle={t("forgotPasswordSubtitle")}
    >
      {status === "sent" ? (
        <div
          style={{
            padding: "22px 20px",
            borderRadius: 18,
            background: "#ECFDF5",
            border: "2px solid #6EE7B7",
            textAlign: "center",
          }}
        >
          <CheckCircle2 size={40} color="#16A34A" style={{ margin: "0 auto 10px" }} />
          <h3 style={{ margin: "0 0 8px", color: "#064E3B", fontSize: 19 }}>
            {t("resetEmailSentTitle")}
          </h3>
          <p style={{ margin: "0 0 18px", color: "#065F46", fontSize: 14, lineHeight: 1.55 }}>
            {t("resetEmailSentDesc", { email: email.trim() })}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button
              type="button"
              className="quest-button"
              onClick={() => {
                setStatus("idle");
                setEmail("");
              }}
            >
              {t("tryAnotherEmail")}
            </button>
            <Link to="/login" className="switch-text" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <ArrowLeft size={15} /> {t("backToLogin")}
            </Link>
          </div>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {status === "unconfigured" && (
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                padding: "12px 14px",
                borderRadius: 12,
                background: "#FEF3C7",
                border: "1.5px solid #F59E0B",
                color: "#78350F",
                marginBottom: 14,
                fontSize: 13.5,
              }}
            >
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 700 }}>{t("emailNotConfiguredTitle")}</div>
                <div>{t("emailNotConfiguredDesc")}</div>
              </div>
            </div>
          )}

          <div>
            <div className={`input-box ${error ? "input-error" : ""}`}>
              <Mail size={21} />
              <input
                id="forgot-email"
                type="email"
                placeholder={t("emailPlaceholder")}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                autoComplete="email"
              />
            </div>
            {error && <small className="field-error">{error}</small>}
          </div>

          <button type="submit" className="quest-button" disabled={loading}>
            {loading ? t("sendingResetLink") : t("sendResetLinkBtn")}
          </button>

          <p className="switch-text">
            <Link to="/login" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <ArrowLeft size={15} /> {t("backToLogin")}
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}

export default ForgotPassword;
