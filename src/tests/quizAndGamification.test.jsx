import { useState } from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import StoryQuizEngine from "../components/game/mission/StoryQuizEngine";
import EpisodeEngine from "../components/game/mission/EpisodeEngine";
import ModulesPage from "../pages/ModulesPage";
import TrophyChestModal from "../components/game/ui/TrophyChestModal";
import FeedbackModal from "../components/FeedbackModal";
import ProfileModal from "../components/ProfileModal";
import ErrorBoundary from "../components/ErrorBoundary";
import { layoutRealmsForModules } from "../data/realmConfig";
import { LanguageProvider, useLanguage } from "../context/LanguageContext";
import { GameAudioProvider } from "../context/GameAudioContext";

const mockApiGet = vi.fn();
const mockApiPost = vi.fn();
const mockApiPut = vi.fn();
const mockUpdateUser = vi.fn();

vi.mock("../api/axios", () => ({
  default: {
    get: (...args) => mockApiGet(...args),
    post: (...args) => mockApiPost(...args),
    put: (...args) => mockApiPut(...args),
  },
  getStoredAccessToken: () => null,
}));

const mockUser = {
  _id: "u1",
  name: "Tara Explorer",
  email: "tara@example.com",
  role: "student",
  level: 2,
  points: 150,
  badges: [{ name: "Safety Guardian", moduleSlug: "my-safety-and-identity", tier: "gold", icon: "shield" }],
};

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    user: mockUser,
    isAuthenticated: true,
    updateUser: mockUpdateUser,
    logout: vi.fn(),
  }),
}));

vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const wrapProviders = (ui) =>
  render(
    <MemoryRouter>
      <LanguageProvider>
        <GameAudioProvider>{ui}</GameAudioProvider>
      </LanguageProvider>
    </MemoryRouter>
  );

describe("Quiz interaction, Module list, Badges, Modals, and ErrorBoundary", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("handles quiz empty fallback, answer check, next navigation, and score/badge results", async () => {
    mockApiGet
      .mockResolvedValueOnce({ data: { success: true, quiz: { _id: "q-empty", questions: [] } } })
      .mockResolvedValueOnce({
        data: {
          success: true,
          quiz: {
            _id: "q1",
            questions: [
              { question: "Should children have clean water?", options: ["Yes", "No"] },
              { question: "Is education a child right?", options: ["Yes", "No"] },
            ],
          },
        },
      });

    const { unmount } = wrapProviders(<StoryQuizEngine slug="my-safety-and-identity" />);
    expect(await screen.findByText("No questions are available in this quest right now.")).toBeInTheDocument();
    unmount();

    mockApiPost
      .mockResolvedValueOnce({ data: { success: true, isCorrect: true, explanation: "Clean water is essential!" } })
      .mockResolvedValueOnce({ data: { success: true, isCorrect: true, explanation: "Every child has the right to learn!" } })
      .mockResolvedValueOnce({
        data: {
          success: true,
          score: 100,
          pointsEarned: 50,
          totalPoints: 200,
          newBadges: [{ name: "Custom Dynamic Defender" }],
          results: [
            { question: "Should children have clean water?", options: ["Yes", "No"], userAnswer: 0, correctIndex: 0 },
            { question: "Is education a child right?", options: ["Yes", "No"], userAnswer: 0, correctIndex: 0 },
          ],
        },
      });

    wrapProviders(<StoryQuizEngine slug="custom-quest" />);

    expect(await screen.findByText("Should children have clean water?")).toBeInTheDocument();
    const nextBtn = screen.getByRole("button", { name: /next/i });
    expect(nextBtn).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Yes" }));
    await waitFor(() => {
      expect(mockApiPost).toHaveBeenCalledWith("/modules/custom-quest/quiz/check", {
        questionIndex: 0,
        selectedOption: 0,
      });
      expect(nextBtn).not.toBeDisabled();
    });

    fireEvent.click(nextBtn);
    expect(await screen.findByText("Is education a child right?")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Yes" }));

    const submitBtn = await screen.findByRole("button", { name: /submit quiz/i });
    await waitFor(() => expect(submitBtn).not.toBeDisabled());
    fireEvent.click(submitBtn);

    expect(await screen.findByText("100%")).toBeInTheDocument();
    expect(screen.getByText(/Custom Dynamic Defender/)).toBeInTheDocument();
  });

  it("renders dynamic collision-free map layout math for 7+ modules and displays ModulesPage lock states", async () => {
    const sampleMods = Array.from({ length: 8 }, (_, idx) => ({
      _id: `m-${idx}`,
      slug: `custom-slug-${idx}`,
      title: `Realm ${idx + 1}`,
      order: idx + 1,
      requiredLevel: idx === 0 ? 1 : 4,
      pointsReward: 60,
    }));

    const layout = layoutRealmsForModules(sampleMods);
    expect(layout.items).toHaveLength(8);
    expect(layout.mapHeight).toBeGreaterThan(540);
    const coords = new Set(layout.items.map((item) => `${item.realm.mapPos.x},${item.realm.mapPos.y}`));
    expect(coords.size).toBe(8);

    mockApiGet
      .mockResolvedValueOnce({ data: { success: true, modules: sampleMods.slice(0, 2) } })
      .mockResolvedValueOnce({ data: { success: true, stats: { points: 50, level: 1, badges: [] } } });

    wrapProviders(<ModulesPage />);
    expect(await screen.findByRole("heading", { name: "Realm 1" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Realm 2" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /start quest/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /locked/i })).toBeDisabled();
  });

  it("displays dynamic module badges in TrophyChestModal, validates ProfileModal & FeedbackModal, and recovers via ErrorBoundary", async () => {
    const customModules = [
      {
        _id: "m-custom",
        slug: "digital-quest",
        title: "Digital Quest",
        badge: {
          enabled: true,
          name: "Cyber Protector",
          description: "Awarded for online safety mastery.",
          tier: "purple",
          icon: "shield",
          translations: { hi: { name: "साइबर रक्षक", description: "" } },
        },
      },
    ];

    wrapProviders(
      <TrophyChestModal
        isOpen
        onClose={() => {}}
        stats={{ points: 150, level: 2, badges: [{ name: "Safety Guardian", moduleSlug: "my-safety-and-identity" }] }}
        modules={customModules}
      />
    );
    expect(screen.getAllByText("Cyber Protector").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Safety Guardian").length).toBeGreaterThanOrEqual(1);

    // Feedback validation
    mockApiGet.mockResolvedValueOnce({ data: { feedback: null } });
    mockApiPost.mockResolvedValueOnce({ data: { success: true } });
    wrapProviders(
      <FeedbackModal
        isOpen
        onClose={() => {}}
        module={{ _id: "m1", slug: "my-safety-and-identity", title: "My Safety & Identity" }}
        completedModules={[{ _id: "m1", slug: "my-safety-and-identity", title: "My Safety & Identity" }]}
      />
    );
    const submitFbBtn = await screen.findByRole("button", { name: /submit feedback/i });
    expect(submitFbBtn).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "5 star" }));
    expect(screen.getByText("Excellent!")).toBeInTheDocument();
    expect(submitFbBtn).not.toBeDisabled();
    fireEvent.change(screen.getByPlaceholderText(/what did you learn/i), {
      target: { value: "Fun module!" },
    });
    fireEvent.click(submitFbBtn);
    await waitFor(() => {
      expect(mockApiPost).toHaveBeenCalledWith("/feedback", {
        moduleId: "m1",
        rating: 5,
        comment: "Fun module!",
      });
    });

    // Profile validation & update
    mockApiPut.mockResolvedValueOnce({
      data: { success: true, user: { _id: "u1", name: "Tara Updated", email: "tara@example.com" } },
    });
    wrapProviders(<ProfileModal isOpen onClose={() => {}} />);
    const nameInput = screen.getByPlaceholderText("Enter your full name");
    fireEvent.change(nameInput, { target: { value: "A" } });
    fireEvent.submit(nameInput.closest("form"));
    expect(await screen.findByText("Name must be at least 2 characters.")).toBeInTheDocument();

    fireEvent.change(nameInput, { target: { value: "Tara Updated" } });
    fireEvent.submit(nameInput.closest("form"));
    await waitFor(() => {
      expect(mockApiPut).toHaveBeenCalledWith("/auth/profile", {
        name: "Tara Updated",
        email: "tara@example.com",
      });
    });

    // ErrorBoundary recovery
    const Boom = ({ shouldThrow }) => {
      if (shouldThrow) throw new Error("Simulated crash");
      return <div>Recovered safely</div>;
    };
    const Harness = () => {
      const [shouldThrow, setShouldThrow] = useState(true);
      return (
        <MemoryRouter>
          <ErrorBoundary onReset={() => setShouldThrow(false)}>
            <Boom shouldThrow={shouldThrow} />
          </ErrorBoundary>
        </MemoryRouter>
      );
    };
    const spyErr = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<Harness />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Oops! Let's steady our compass.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(await screen.findByText("Recovered safely")).toBeInTheDocument();
    spyErr.mockRestore();
  });

  it("renders each episode and standalone quiz question once without promptIntro duplication across all 4 languages", async () => {
    const sampleQuestions = Array.from({ length: 10 }, (_, idx) => ({
      question: idx === 0 ? "What should a child do if they feel unsafe?" : `Question ${idx + 1}?`,
      options: ["Option A", "Option B", "Option C", "Option D"],
    }));

    mockApiGet.mockResolvedValue({
      data: {
        success: true,
        quiz: { _id: "q-safety", questions: sampleQuestions },
      },
    });
    mockApiPut.mockResolvedValue({ data: { success: true } });

    const LangSwitcher = () => {
      const { setLanguage } = useLanguage();
      return (
        <div>
          <button type="button" onClick={() => setLanguage("hi")}>lang-hi</button>
          <button type="button" onClick={() => setLanguage("mr")}>lang-mr</button>
          <button type="button" onClick={() => setLanguage("es")}>lang-es</button>
          <button type="button" onClick={() => setLanguage("en")}>lang-en</button>
        </div>
      );
    };

    const { unmount } = wrapProviders(
      <>
        <LangSwitcher />
        <EpisodeEngine
          module={{ _id: "m1", slug: "my-safety-and-identity", title: "My Safety & Identity", requiredLevel: 1 }}
          progress={null}
        />
      </>
    );

    await waitFor(() => expect(mockApiGet).toHaveBeenCalledWith("/modules/my-safety-and-identity/quiz"));

    // Advance past the 3 opening dialogue steps to Question 0
    for (let i = 0; i < 3; i++) {
      fireEvent.click(screen.getByRole("button", { name: /continue/i }));
    }

    // English: displays exact question once (no duplicate "Tara asks you: ...")
    expect(await screen.findByText("What should a child do if they feel unsafe?")).toBeInTheDocument();
    expect(screen.queryByText(/Tara asks you:/i)).not.toBeInTheDocument();

    // Language switch updates question text cleanly without duplication
    fireEvent.click(screen.getByRole("button", { name: "lang-hi" }));
    expect(await screen.findByText("यदि कोई बच्चा असुरक्षित महसूस करता है तो उसे क्या करना चाहिए?")).toBeInTheDocument();
    expect(screen.queryByText(/तारा ने पूछा/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "lang-mr" }));
    expect(await screen.findByText("असुरक्षित वाटल्यास मुलाने काय करावे?")).toBeInTheDocument();
    expect(screen.queryByText(/तारा विचारते/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "lang-es" }));
    expect(await screen.findByText("¿Qué debe hacer un niño si se siente inseguro?")).toBeInTheDocument();
    expect(screen.queryByText(/Tara pregunta/)).not.toBeInTheDocument();

    unmount();
  });
});
