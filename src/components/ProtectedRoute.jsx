import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

function ProtectedRoute({ children }) {

  const {
    loading,
    isAuthenticated,
  } = useAuth();
  const { t } = useLanguage();

  if (loading) {

    return (
      <div className="loading-screen">
        {t("checkingSessionMsg")}
      </div>
    );

  }

  if (!isAuthenticated) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }

  return children;
}

export default ProtectedRoute;