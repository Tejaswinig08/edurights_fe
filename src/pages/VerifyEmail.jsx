import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, XCircle, Mail } from "lucide-react";
import toast from "react-hot-toast";

import AuthShell from "../components/AuthShell";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";

// Deduplicate token verification calls across React StrictMode remounts
const verifyRequests = new Map();
function verifyTokenOnce(token) {
  if (!verifyRequests.has(token)) {
    verifyRequests.set(
      token,
      api.get(`/auth/verify-email/${token}`).then(
        (res) => ({ status: res.data?.success ? "success" : "error", message: "" }),
        (err) => {
          if (err?.response?.status === 429) {
            return {
              status: "rate_limited",
              message: err.response?.data?.message || "",
            };
          }
          if (!err?.response) {
            return { status: "network_error", message: "" };
          }
          return { status: "error", message: "" };
        }
      )
    );
  }
  return verifyRequests.get(token);
}

function VerifyEmail() {
  const { token } = useParams();
  const { t, language } = useLanguage();

  const [status, setStatus] = useState("verifying"); // verifying | success | error | rate_limited | network_error
  const [errorMessage, setErrorMessage] = useState("");
  const [resendEmail, setResendEmail] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendNotice, setResendNotice] = useState("");

  const runVerification = useCallback(
    (forceFresh = false) => {
      if (forceFresh) {
        verifyRequests.delete(token);
        setStatus("verifying");
        setErrorMessage("");
      }
      let active = true;
      verifyTokenOnce(token).then((result) => {
        if (active) {
          setStatus(result.status);
          setErrorMessage(result.message || "");
        }
      });
      return () => {
        active = false;
      };
    },
    [token]
  );

  useEffect(() => runVerification(false), [runVerification]);

  const handleResend = async (e) => {
    e.preventDefault();
    const cleanEmail = resendEmail.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      toast.error(t("validEmail"));
      return;
    }

    try {
      setResendLoading(true);
      const res = await api.post("/auth/resend-verification", {
        email: cleanEmail,
        language,
      });
      if (res.data?.emailConfigured === false) {
        toast.error(t("emailNotConfiguredDesc"));
        return;
      }
      setResendNotice(t("resendSuccessMsg"));
      toast.success(t("resendSuccessMsg"));
    } catch (err) {
      if (err.response?.data?.code === "EMAIL_NOT_CONFIGURED") {
        toast.error(t("emailNotConfiguredDesc"));
      } else if (!err.response) {
        toast.error(t("serverErrorMsg"));
      } else {
        toast.error(err.response?.data?.message || t("somethingWrong"));
      }
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <AuthShell
      mode="verify"
      title={t("verifyEmailTitle")}
      subtitle={
        status === "verifying"
          ? t("verifyingEmail")
          : status === "success"
          ? t("emailVerifiedSuccess")
          : status === "network_error"
          ? t("serverErrorMsg")
          : status === "rate_limited"
          ? errorMessage || t("somethingWrong")
          : t("emailVerifyFailed")
      }
    >
      {status === "verifying" ? (
        <div style={{ textAlign: "center", padding: "28px 16px" }}>
          <div className="loader-spinner" style={{ margin: "0 auto 12px" }} />
          <p style={{ margin: 0, color: "#065F46", fontWeight: 700 }}>{t("pleaseWait")}</p>
        </div>
      ) : status === "success" ? (
        <div
          style={{
            padding: "22px 20px",
            borderRadius: 18,
            background: "#ECFDF5",
            border: "2px solid #6EE7B7",
            textAlign: "center",
          }}
        >
          <CheckCircle2 size={44} color="#16A34A" style={{ margin: "0 auto 10px" }} />
          <h3 style={{ margin: "0 0 8px", color: "#064E3B", fontSize: 19 }}>
            {t("verifiedTitle")}
          </h3>
          <p style={{ margin: "0 0 18px", color: "#065F46", fontSize: 14, lineHeight: 1.55 }}>
            {t("verifiedDesc")}
          </p>
          <Link to="/login" className="quest-button" style={{ display: "inline-flex", justifyContent: "center", textDecoration: "none" }}>
            {t("continueToLogin")}
          </Link>
        </div>
      ) : status === "network_error" || status === "rate_limited" ? (
        <div
          style={{
            padding: "22px 20px",
            borderRadius: 18,
            background: "#FFFBEB",
            border: "2px solid #FCD34D",
            textAlign: "center",
          }}
        >
          <XCircle size={42} color="#D97706" style={{ margin: "0 auto 10px" }} />
          <h3 style={{ margin: "0 0 8px", color: "#92400E", fontSize: 19 }}>
            {t("verifyFailedTitle")}
          </h3>
          <p style={{ margin: "0 0 18px", color: "#78350F", fontSize: 14, lineHeight: 1.5 }}>
            {status === "network_error" ? t("serverErrorMsg") : errorMessage || t("somethingWrong")}
          </p>
          <button
            type="button"
            className="quest-button"
            onClick={() => runVerification(true)}
            style={{ marginBottom: 12 }}
          >
            {t("tryAgain")}
          </button>
          <p className="switch-text" style={{ marginTop: 6 }}>
            <Link to="/login">{t("backToLogin")}</Link>
          </p>
        </div>
      ) : (
        <div
          style={{
            padding: "22px 20px",
            borderRadius: 18,
            background: "#FEF2F2",
            border: "2px solid #FCA5A5",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <XCircle size={42} color="#DC2626" style={{ margin: "0 auto 10px" }} />
            <h3 style={{ margin: "0 0 6px", color: "#7F1D1D", fontSize: 19 }}>
              {t("verifyFailedTitle")}
            </h3>
            <p style={{ margin: 0, color: "#991B1B", fontSize: 14, lineHeight: 1.5 }}>
              {t("verifyFailedDesc")}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleResend} noValidate>
            <div className="input-box">
              <Mail size={21} />
              <input
                id="resend-verify-email"
                type="email"
                placeholder={t("emailPlaceholder")}
                value={resendEmail}
                onChange={(e) => setResendEmail(e.target.value)}
              />
            </div>
            {resendNotice && (
              <p style={{ color: "#065F46", fontSize: 13.5, fontWeight: 700, marginBottom: 10 }}>
                {resendNotice}
              </p>
            )}
            <button type="submit" className="quest-button" disabled={resendLoading}>
              {resendLoading ? t("sendingVerificationBtn") : t("resendVerificationBtn")}
            </button>
          </form>

          <p className="switch-text" style={{ marginTop: 14 }}>
            <Link to="/login">{t("backToLogin")}</Link>
          </p>
        </div>
      )}
    </AuthShell>
  );
}

export default VerifyEmail;
