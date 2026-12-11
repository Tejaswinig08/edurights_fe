import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import WorldBackdrop3D from "./components/game/environments/WorldBackdrop3D";
import ExplorerCharacter from "./components/game/characters/ExplorerCharacter";
import { useLanguage } from "./context/LanguageContext";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const ModulesPage = lazy(() => import("./pages/ModulesPage"));
const ModuleDetail = lazy(() => import("./pages/ModuleDetail"));
const QuizPage = lazy(() => import("./pages/QuizPage"));
const KnowledgeHub = lazy(() => import("./pages/KnowledgeHub"));
const KnowledgeArticlePage = lazy(() => import("./pages/KnowledgeArticlePage"));

// Admin pages (code-split separately from student adventure bundle)
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminUsers = lazy(() => import("./pages/admin/AdminUsers"));
const AdminModules = lazy(() => import("./pages/admin/AdminModules"));
const AdminQuizzes = lazy(() => import("./pages/admin/AdminQuizzes"));
const AdminKnowledge = lazy(() => import("./pages/admin/AdminKnowledge"));
const AdminFeedback = lazy(() => import("./pages/admin/AdminFeedback"));
const AdminAnalytics = lazy(() => import("./pages/admin/AdminAnalytics"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings"));

const AdventureLoader = () => {
  const { t } = useLanguage();
  return (
    <WorldBackdrop3D biome="world" className="game-shell">
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
        <ExplorerCharacter state="walking" size={140} />
        <div className="storybook-panel" style={{ padding: "12px 24px", fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700 }}>
          {t("loadingAdventure")}
        </div>
      </div>
    </WorldBackdrop3D>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <ScrollToTop />

      <Suspense fallback={<AdventureLoader />}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/verify-email/:token" element={<VerifyEmail />} />

          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/modules" element={<ProtectedRoute><ModulesPage /></ProtectedRoute>} />
          <Route path="/modules/:slug" element={<ProtectedRoute><ModuleDetail /></ProtectedRoute>} />
          <Route path="/modules/:slug/quiz" element={<ProtectedRoute><QuizPage /></ProtectedRoute>} />
          <Route path="/knowledge" element={<ProtectedRoute><KnowledgeHub /></ProtectedRoute>} />
          <Route path="/knowledge/:id" element={<ProtectedRoute><KnowledgeArticlePage /></ProtectedRoute>} />

          {/* ===== ADMIN ROUTES ===== */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
          <Route path="/admin/modules" element={<AdminRoute><AdminModules /></AdminRoute>} />
          <Route path="/admin/quizzes" element={<AdminRoute><AdminQuizzes /></AdminRoute>} />
          <Route path="/admin/knowledge" element={<AdminRoute><AdminKnowledge /></AdminRoute>} />
          <Route path="/admin/feedback" element={<AdminRoute><AdminFeedback /></AdminRoute>} />
          <Route path="/admin/analytics" element={<AdminRoute><AdminAnalytics /></AdminRoute>} />
          <Route path="/admin/settings" element={<AdminRoute><AdminSettings /></AdminRoute>} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
