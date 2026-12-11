import { useState, useEffect } from "react";
import { X, User, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import api from "../api/axios";
import toast from "react-hot-toast";

const ProfileModal = ({ isOpen, onClose, onProfileUpdated }) => {
  const { user, updateUser, loadUser } = useAuth();
  const { t, formatNumber, getBadgeName } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (isOpen && user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setError("");
      setSuccess("");
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName) {
      setError(t("fullNameRequired"));
      return;
    }

    if (cleanName.length < 2) {
      setError(t("nameMinError"));
      return;
    }

    if (cleanName.length > 50) {
      setError(t("nameMaxError"));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setError(t("validEmail"));
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.put("/auth/profile", {
        name: cleanName,
        email: cleanEmail,
      });

      if (res.data.success) {
        if (updateUser) {
          updateUser(res.data.user);
        } else if (loadUser) {
          await loadUser();
        }

        toast.success(t("profileUpdatedSuccess"));
        setSuccess(t("profileUpdatedSuccess"));

        if (onProfileUpdated) {
          onProfileUpdated(res.data.user);
        }

        setTimeout(() => {
          onClose();
        }, 600);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || t("profileUpdateFailed")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="feedback-modal-overlay" onClick={onClose}>
      <div
        className="feedback-modal-card"
        style={{ maxWidth: 480 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="feedback-modal-header">
          <div className="feedback-modal-title-wrap">
            <span className="feedback-modal-icon"><User size={20} /></span>
            <div>
              <h3>{t("updateProfile")}</h3>
              <p className="feedback-modal-subtitle">
                {t("updateProfileSubtitle")}
              </p>
            </div>
          </div>
          <button
            className="feedback-modal-close"
            onClick={onClose}
            aria-label={t("closeBtn")}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <form
          onSubmit={handleSubmit}
          className="feedback-modal-form"
          style={{ padding: 24 }}
        >
          {/* Quick Account Summary */}
          <div className="profile-stats-summary">
            <div className="profile-stat-item">
              <div className="stat-num">
                {user?.role === "admin" ? t("roleAdminLabel") : t("roleUserLabel")}
              </div>
              <div className="stat-lbl">{t("profileRoleLabel")}</div>
            </div>
            <div className="profile-stat-item">
              <div className="stat-num">{t("level")} {formatNumber(user?.level || 1)}</div>
              <div className="stat-lbl">{t("profileRankLabel")}</div>
            </div>
            <div className="profile-stat-item">
              <div className="stat-num">{formatNumber(user?.points || 0)} XP</div>
              <div className="stat-lbl">{t("points")}</div>
            </div>
            <div className="profile-stat-item">
              <div className="stat-num">{formatNumber(user?.badges?.length || 0)}</div>
              <div className="stat-lbl">{t("profileBadgesLabel")}</div>
            </div>
          </div>

          {Array.isArray(user?.badges) && user.badges.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#0f766e", marginBottom: 6 }}>
                {t("earnedBadgesCountLabel")}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {user.badges.map((b, idx) => (
                  <span
                    key={`${b.moduleSlug || b.name}-${idx}`}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "#ECFDF5",
                      border: "1px solid #A7F3D0",
                      color: "#065F46",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {getBadgeName(b)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Full Name */}
          <div className="feedback-form-group" style={{ marginBottom: 16 }}>
            <label
              className="feedback-label"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 6,
              }}
            >
              <User size={15} />
              <span>{t("fullNameLabel")}</span>
            </label>
            <input
              type="text"
              className="profile-modal-input"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              placeholder={t("enterYourNamePlaceholder")}
              required
              minLength={2}
              maxLength={50}
              disabled={submitting}
            />
          </div>

          {/* Email Address */}
          <div className="feedback-form-group" style={{ marginBottom: 16 }}>
            <label
              className="feedback-label"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 6,
              }}
            >
              <Mail size={15} />
              <span>{t("emailLabel")}</span>
            </label>
            <input
              type="email"
              className="profile-modal-input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder={t("emailPlaceholder")}
              required
              disabled={submitting}
            />
          </div>

          {/* Error Alert */}
          {error && (
            <div
              className="feedback-alert error"
              style={{ marginBottom: 16 }}
            >
              {error}
            </div>
          )}

          {/* Success Alert */}
          {success && (
            <div
              className="feedback-alert success"
              style={{ marginBottom: 16 }}
            >
              {success}
            </div>
          )}

          {/* Modal Actions */}
          <div className="feedback-modal-actions">
            <button
              type="button"
              className="feedback-cancel-btn"
              onClick={onClose}
              disabled={submitting}
            >
              {t("cancel")}
            </button>
            <button
              type="submit"
              className="feedback-submit-btn"
              disabled={submitting}
            >
              {submitting ? t("savingProfileBtn") : t("saveProfileBtn")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
