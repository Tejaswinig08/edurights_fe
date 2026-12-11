import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import toast from "react-hot-toast";

import api, {
  clearPendingRefresh,
  getStoredAccessToken,
  setStoredAccessToken,
  clearStoredAccessToken,
} from "../api/axios";
import { translations } from "../translations/translations";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


  // ==========================================
  // LOAD CURRENT USER
  // ==========================================

  const loadUser = async () => {
    const token = getStoredAccessToken();

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const response = await api.get("/auth/me");
      setUser(response.data.user);
    } catch (error) {
      console.error("Unable to load user:", error);
      clearStoredAccessToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };


  // ==========================================
  // CHECK USER WHEN APP STARTS
  // ==========================================

  useEffect(() => {
    loadUser();

    const handleSessionExpired = () => {
      clearPendingRefresh();
      clearStoredAccessToken();
      setUser(null);
      const lang = localStorage.getItem("edurights-language") || "en";
      toast.error(
        translations[lang]?.sessionExpiredMsg ||
          translations.en?.sessionExpiredMsg ||
          "Your session has expired. Please log in again."
      );
    };

    const handleStorageChange = (e) => {
      if (e.key === "accessToken" && !e.newValue && !getStoredAccessToken()) {
        setUser(null);
      }
    };

    window.addEventListener("edurights:session-expired", handleSessionExpired);
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("edurights:session-expired", handleSessionExpired);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);


  // ==========================================
  // LOGIN
  // ==========================================

  const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    const { accessToken, user } = response.data;

    if (accessToken) {
      setStoredAccessToken(accessToken, Boolean(credentials?.rememberMe));
    }

    setUser(user);
    return response.data;
  };


  // ==========================================
  // LOGOUT
  // ==========================================

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      clearPendingRefresh();
      clearStoredAccessToken();
      setUser(null);
    }
  };


  const updateUser = (updatedUser) => {
    setUser((prev) => (prev ? { ...prev, ...updatedUser } : updatedUser));
  };


  // ==========================================
  // CONTEXT
  // ==========================================

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated:
          Boolean(user),
        login,
        logout,
        loadUser,
        updateUser,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}


// ==========================================
// USE AUTH
// ==========================================

export function useAuth() {

  return useContext(
    AuthContext
  );

}