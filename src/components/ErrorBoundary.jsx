import { Component } from "react";
import { RotateCcw, Home } from "lucide-react";
import { translations } from "../translations/translations";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "",
    };
  }

  componentDidCatch(error, info) {
    console.error("EduRights UI ErrorBoundary caught error:", error, info?.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false, errorMessage: "" });
    if (typeof this.props.onReset === "function") {
      this.props.onReset();
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    let lang;
    try {
      lang = localStorage.getItem("edurights-language") || "en";
    } catch {
      lang = "en";
    }
    const dict = translations[lang] || translations.en;

    return (
      <div
        role="alert"
        style={{
          minHeight: this.props.compact ? "320px" : "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          background: this.props.compact ? "transparent" : "linear-gradient(180deg, #E0F2FE 0%, #DCFCE7 100%)",
        }}
      >
        <div
          className="storybook-panel"
          style={{
            maxWidth: 520,
            width: "100%",
            padding: "28px 24px",
            textAlign: "center",
            background: "#FFFDF5",
            border: "3px solid #FDE68A",
            borderRadius: 24,
            boxShadow: "0 18px 40px rgba(15, 23, 42, 0.14)",
          }}
        >
          <h2 style={{ margin: "0 0 10px", fontSize: 22, color: "#064E3B" }}>
            {dict.compassSteadyTitle || "Oops! Let's steady our compass."}
          </h2>
          <p style={{ margin: "0 0 18px", color: "#475569", fontSize: 15, lineHeight: 1.5 }}>
            {dict.appErrorFallbackDesc ||
              "Something unexpected happened on this screen, but your learning progress is safe."}
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <button
              type="button"
              className="game-btn game-btn-primary"
              onClick={this.handleRetry}
            >
              <RotateCcw size={16} />
              <span>{dict.tryAgain || "Try Again"}</span>
            </button>
            <a
              href="/dashboard"
              className="game-btn game-btn-ghost"
              style={{ textDecoration: "none" }}
            >
              <Home size={16} />
              <span>{dict.backToDashboard || "Back to Dashboard"}</span>
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
