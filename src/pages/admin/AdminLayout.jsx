import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Puzzle,
  Newspaper,
  MessageSquare,
  BarChart3,
  Settings,
  Compass,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import "../../styles/admin.css";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/admin", end: true },
  { icon: Users, label: "Users", path: "/admin/users" },
  { icon: BookOpen, label: "Modules", path: "/admin/modules" },
  { icon: Puzzle, label: "Quizzes", path: "/admin/quizzes" },
  { icon: Newspaper, label: "Knowledge Hub", path: "/admin/knowledge" },
  { icon: MessageSquare, label: "Feedback", path: "/admin/feedback" },
  { icon: BarChart3, label: "Analytics", path: "/admin/analytics" },
  { icon: Settings, label: "Settings", path: "/admin/settings" },
];

function AdminLayout({ children, pageTitle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="admin-layout">
      {/* ===== SIDEBAR ===== */}
      <aside className={`admin-sidebar ${mobileNavOpen ? "open" : ""}`}>
        <div className="admin-sidebar-logo">
          <div className="admin-logo-badge">
            <Compass size={20} />
          </div>
          <div>
            <h2>EduRights</h2>
            <small className="admin-logo-sub">Command Center</small>
          </div>
          <button
            type="button"
            className="admin-mobile-close"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end ?? false}
                onClick={() => setMobileNavOpen(false)}
                className={({ isActive }) =>
                  `admin-nav-item${isActive ? " active" : ""}`
                }
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
          <NavLink
            to="/dashboard"
            className="admin-nav-item admin-world-return"
            onClick={() => setMobileNavOpen(false)}
          >
            <Compass size={17} />
            <span>Adventure World</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <button
            className="admin-logout-btn"
            onClick={handleLogout}
            style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6 }}
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* ===== MAIN AREA ===== */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              <Menu size={20} />
            </button>
            <h1>{pageTitle || "Command Center"}</h1>
          </div>

          <div className="admin-topbar-info">
            <span className="admin-user-chip">
              {user?.name || user?.email || "Admin"}
            </span>
            <span className="admin-role-pill">Admin</span>
          </div>
        </header>

        <main className="admin-page">{children}</main>
      </div>
    </div>
  );
}

export default AdminLayout;
