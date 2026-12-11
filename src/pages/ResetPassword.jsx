import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, XCircle, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

import AuthShell from "../components/AuthShell";
import PasswordInput from "../components/PasswordInput";
import PasswordRules from "../components/PasswordRules";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";

const STRONG_PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

function ResetPassword() {
  const { token } = useParams();
  const { t, language } = useLanguage();

  const [checkingToken, setCheckingToken] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showRules, setShowRules] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    let active = true;
    const validateToken = async () => {
      try {
        const res = await api.get(`/auth/reset-password/${token}`);
        if (active) setTokenValid(Boolean(res.data?.valid));
      } catch {
        if (active) setTokenValid(false);
      } finally {
        if (active) setCheckingToken(false);
      }
    };
    validateToken();
    return () => {
      active = false;
    };
  }, [token]);

  const validate = () => {
    const nextErrors = {};
    if (!password) {
      nextErrors.password = t("passwordRequired");
    } else if (!STRONG_PASSWORD_RE.test(password)) {
      nextErrors.password = t("meetPasswordRulesError");
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = t("confirmPasswordError");
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = t("passwordMismatch");
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await api.post(`/auth/reset-password/${token}`, { password });
      if (res.data?.success) {
        setCompleted(true);
        toast.success(t("resetSuccess"));
      }
    } catch (err) {
      const code = err.response?.data?.code;
      if (code === "INVALID_OR_EXPIRED_TOKEN") {
        setTokenValid(false);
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
      mode="reset"
      title={t("resetPasswordTitle")}
      subtitle={t("resetPasswordSubtitle")}
    >
      {checkingToken ? (
        <div style={{ textAlign: "center", padding: "28px 16px" }}>
          <div className="loader-spinner" style={{ margin: "0 auto 12px" }} />
          <p style={{ margin: 0, color: "#065F46", fontWeight: 700 }}>{t("checkingResetLink")}</p>
        </div>
      ) : completed ? (
        <div
          style={{
            padding: "22px 20px",
            borderRadius: 18,
            background: "#ECFDF5",
            border: "2px solid #6EE7B7",
            textAlign: "center",
          }}
        >
          <CheckCircle2 size={42} color="#16A34A" style={{ margin: "0 auto 10px" }} />
          <h3 style={{ margin: "0 0 8px", color: "#064E3B", fontSize: 19 }}>
            {t("resetSuccessTitle")}
          </h3>
          <p style={{ margin: "0 0 18px", color: "#065F46", fontSize: 14, lineHeight: 1.55 }}>
            {t("resetSuccessDesc")}
          </p>
          <Link to="/login" className="quest-button" style={{ display: "inline-flex", justifyContent: "center", textDecoration: "none" }}>
            {t("continueToLogin")}
          </Link>
        </div>
      ) : !tokenValid ? (
        <div
          style={{
            padding: "22px 20px",
            borderRadius: 18,
            background: "#FEF2F2",
            border: "2px solid #FCA5A5",
            textAlign: "center",
          }}
        >
          <XCircle size={42} color="#DC2626" style={{ margin: "0 auto 10px" }} />
          <h3 style={{ margin: "0 0 8px", color: "#7F1D1D", fontSize: 19 }}>
            {t("invalidResetLinkTitle")}
          </h3>
          <p style={{ margin: "0 0 18px", color: "#991B1B", fontSize: 14, lineHeight: 1.55 }}>
            {t("invalidResetLinkDesc")}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Link to="/forgot-password" className="quest-button" style={{ display: "inline-flex", justifyContent: "center", textDecoration: "none" }}>
              {t("requestNewResetLink")}
            </Link>
            <Link to="/login" className="switch-text" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <ArrowLeft size={15} /> {t("backToLogin")}
            </Link>
          </div>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div>
            <div className={`input-box ${errors.password ? "input-error" : ""}`}>
              <PasswordInput
                name="password"
                value={password}
                placeholder={t("newPasswordLabel")}
                onFocus={() => setShowRules(true)}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: "" }));
                }}
                autoComplete="new-password"
              />
            </div>
            {errors.password && <small className="field-error">{errors.password}</small>}
          </div>

          {(showRules || password.length > 0) && (
            <PasswordRules password={password} language={language} />
          )}

          <div>
            <div className={`input-box ${errors.confirmPassword ? "input-error" : ""}`}>
              <PasswordInput
                name="confirmPassword"
                value={confirmPassword}
                placeholder={t("confirmNewPasswordLabel")}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, confirmPassword: "" }));
                }}
                autoComplete="new-password"
              />
            </div>
            {errors.confirmPassword && (
              <small className="field-error">{errors.confirmPassword}</small>
            )}
          </div>

          {confirmPassword && password === confirmPassword && (
            <p className="field-success" style={{ color: "#15803D", fontSize: 13, fontWeight: 700, margin: "-4px 0 6px" }}>
              ✓ {t("passwordsMatchOk")}
            </p>
          )}

          <button type="submit" className="quest-button" disabled={loading}>
            {loading ? t("resettingPassword") : t("resetPasswordBtn")}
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

export default ResetPassword;
