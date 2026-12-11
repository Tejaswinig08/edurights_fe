import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "/api" : "http://localhost:5000/api"),
  withCredentials: true,
  headers: {
    "X-Requested-With": "XMLHttpRequest",
  },
});

const AUTH_NO_REFRESH_PATHS = [
  "/auth/login",
  "/auth/signup",
  "/auth/refresh",
  "/auth/logout",
];

let refreshPromise = null;

export const getStoredAccessToken = () => {
  try {
    return sessionStorage.getItem("accessToken") || localStorage.getItem("accessToken");
  } catch {
    return localStorage.getItem("accessToken");
  }
};

export const setStoredAccessToken = (token, rememberMe) => {
  try {
    localStorage.removeItem("accessToken");
    sessionStorage.removeItem("accessToken");
    if (!token) return;
    if (rememberMe) {
      localStorage.setItem("accessToken", token);
    } else {
      sessionStorage.setItem("accessToken", token);
    }
  } catch {
    // Storage access blocked
  }
};

export const clearStoredAccessToken = () => {
  try {
    localStorage.removeItem("accessToken");
    sessionStorage.removeItem("accessToken");
  } catch {
    // Ignore
  }
};

export const clearPendingRefresh = () => {
  refreshPromise = null;
};

const requestNewAccessToken = () => {
  if (!refreshPromise) {
    refreshPromise = api
      .post(
        "/auth/refresh",
        {},
        {
          headers: { "X-Requested-With": "XMLHttpRequest" },
        }
      )
      .then((res) => {
        const newToken = res.data?.accessToken;
        if (!newToken) {
          throw new Error("Missing accessToken in refresh response");
        }
        const persist =
          typeof res.data?.rememberMe === "boolean"
            ? res.data.rememberMe
            : Boolean(localStorage.getItem("accessToken"));
        setStoredAccessToken(newToken, persist);
        return newToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

// ==========================================
// ATTACH ACCESS TOKEN
// ==========================================

api.interceptors.request.use(
  (config) => {
    const token = getStoredAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// RESPONSE ERROR HANDLER (SILENT ROTATING REFRESH)
// ==========================================

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const url = originalRequest?.url || "";
    const skipRefresh = AUTH_NO_REFRESH_PATHS.some((p) => url.includes(p));

    if (status === 401 && originalRequest && !originalRequest._retry && !skipRefresh) {
      originalRequest._retry = true;
      try {
        const newToken = await requestNewAccessToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        clearStoredAccessToken();
        window.dispatchEvent(new CustomEvent("edurights:session-expired"));
        return Promise.reject(refreshError);
      }
    }

    if (status === 401 && url.includes("/auth/refresh")) {
      clearStoredAccessToken();
    }

    return Promise.reject(error);
  }
);

export default api;