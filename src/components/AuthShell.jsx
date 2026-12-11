import { motion, useReducedMotion } from "framer-motion";
import BrandPanel from "./BrandPanel";
import AuthTabs from "./AuthTabs";
import LanguageSelector from "./LanguageSelector";
import WorldBackdrop3D from "./game/environments/WorldBackdrop3D";

function AuthShell({ mode, title, subtitle, children }) {
  const reduced = useReducedMotion();

  return (
    <WorldBackdrop3D biome="auth" className="game-shell">
      <main
        className="auth-page"
        style={{
          background: "transparent",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "28px 16px",
        }}
      >
        <motion.section
          className="auth-card"
          initial={reduced ? {} : { opacity: 0, y: 22, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{
            border: "4px solid #FDE68A",
            boxShadow: "0 24px 60px rgba(15, 23, 42, 0.26), 0 8px 0 #D97706",
            borderRadius: 30,
            overflow: "hidden",
            background: "#FFFDF7",
          }}
        >
          <BrandPanel mode={mode} />

          <section className="auth-content" style={{ background: "#FFFDF7" }}>
            <div className="auth-top-bar">
              <LanguageSelector />
            </div>

            <AuthTabs active={mode} />

            <div className="form-heading">
              <h2 style={{ fontFamily: "var(--font-display)", color: "#064E3B" }}>
                {title}
              </h2>
              <p>{subtitle}</p>
            </div>

            {children}
          </section>
        </motion.section>
      </main>
    </WorldBackdrop3D>
  );
}

export default AuthShell;
