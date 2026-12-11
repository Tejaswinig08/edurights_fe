import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LanguageSelector from "../components/LanguageSelector";
import KnowledgeHub from "../pages/KnowledgeHub";
import { LanguageProvider, useLanguage } from "../context/LanguageContext";
import { GameAudioProvider } from "../context/GameAudioContext";

const mockApiGet = vi.fn();
const mockApiPut = vi.fn();

vi.mock("../api/axios", () => ({
  default: {
    get: (...args) => mockApiGet(...args),
    put: (...args) => mockApiPut(...args),
  },
  getStoredAccessToken: () => null,
}));

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    user: { _id: "u1", name: "Tara", role: "student", level: 2, points: 120, badges: [] },
    isAuthenticated: false,
    logout: vi.fn(),
  }),
}));

const LangProbe = () => {
  const { t, language, translateCategory } = useLanguage();
  return (
    <div>
      <span data-testid="lang-code">{language}</span>
      <span data-testid="nav-dash">{t("navDashboard")}</span>
      <span data-testid="cat-cs">{translateCategory("case-study")}</span>
      <LanguageSelector />
    </div>
  );
};

describe("Language switching and Knowledge Hub filtering", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("switches languages cleanly across English, Hindi, Marathi, and Spanish and persists selection", () => {
    render(
      <LanguageProvider>
        <LangProbe />
      </LanguageProvider>
    );

    expect(screen.getByTestId("lang-code")).toHaveTextContent("en");
    expect(screen.getByTestId("nav-dash")).toHaveTextContent("Dashboard");

    fireEvent.click(screen.getByRole("button", { name: "हिंदी" }));
    expect(screen.getByTestId("lang-code")).toHaveTextContent("hi");
    expect(screen.getByTestId("nav-dash")).toHaveTextContent("डैशबोर्ड");
    expect(screen.getByTestId("cat-cs")).toHaveTextContent("केस स्टडी");
    expect(localStorage.getItem("edurights-language")).toBe("hi");

    fireEvent.click(screen.getByRole("button", { name: "मराठी" }));
    expect(screen.getByTestId("lang-code")).toHaveTextContent("mr");
    expect(screen.getByTestId("nav-dash")).toHaveTextContent("डॅशबोर्ड");

    fireEvent.click(screen.getByRole("button", { name: "Español" }));
    expect(screen.getByTestId("lang-code")).toHaveTextContent("es");
    expect(screen.getByTestId("cat-cs")).toHaveTextContent("Casos de Estudio");
  });

  it("loads Knowledge Hub articles, switches category tabs, filters by search, and supports error retry", async () => {
    const sampleArticles = [
      {
        _id: "a1",
        title: "Play to Learn",
        category: "article",
        secondaryCategories: ["case-study"],
        content: "Story about joyful play in schools.",
        source: "UNICEF India",
      },
      {
        _id: "f1",
        title: "What is anaemia?",
        category: "faq",
        secondaryCategories: [],
        content: "Nutrition FAQ for growing children.",
        source: "UNICEF",
      },
    ];

    mockApiGet
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValueOnce({ data: { success: true, articles: sampleArticles } })
      .mockResolvedValueOnce({ data: { success: true, articles: [sampleArticles[0]] } })
      .mockResolvedValueOnce({ data: { success: true, articles: [sampleArticles[1]] } });

    render(
      <MemoryRouter>
        <LanguageProvider>
          <GameAudioProvider>
            <KnowledgeHub />
          </GameAudioProvider>
        </LanguageProvider>
      </MemoryRouter>
    );

    // First load fails -> shows retry button cleanly instead of blank/empty state
    expect(await screen.findByText("Could not load content. Please try again.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));

    // Retry succeeds -> shows Articles with secondary Case Study badge + FAQ
    expect(await screen.findByText("Play to Learn")).toBeInTheDocument();
    expect(screen.getByText("What is anaemia?")).toBeInTheDocument();
    expect(screen.getByText("Case Study")).toBeInTheDocument();

    // Filter by search input locally
    const searchInput = screen.getByRole("searchbox");
    fireEvent.change(searchInput, { target: { value: "Play" } });
    expect(screen.getByText("Play to Learn")).toBeInTheDocument();
    expect(screen.queryByText("What is anaemia?")).not.toBeInTheDocument();
    fireEvent.change(searchInput, { target: { value: "" } });

    // Switch to Case Studies tab
    fireEvent.click(screen.getByRole("button", { name: "Case Studies" }));
    await waitFor(() => {
      expect(mockApiGet).toHaveBeenCalledWith("/knowledge?category=case-study");
    });

    // Switch to FAQs tab
    fireEvent.click(screen.getByRole("button", { name: "FAQs" }));
    await waitFor(() => {
      expect(mockApiGet).toHaveBeenCalledWith("/knowledge?category=faq");
    });
    expect(await screen.findByText("What is anaemia?")).toBeInTheDocument();
  });
});
