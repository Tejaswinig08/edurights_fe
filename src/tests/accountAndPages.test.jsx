import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import VerifyEmail from "../pages/VerifyEmail";
import ResetPassword from "../pages/ResetPassword";
import Dashboard from "../pages/Dashboard";
import AdminUsers from "../pages/admin/AdminUsers";
import { LanguageProvider } from "../context/LanguageContext";
import { GameAudioProvider } from "../context/GameAudioContext";

const mockApiGet = vi.fn();
const mockApiPost = vi.fn();
const mockApiPut = vi.fn();

vi.mock("../api/axios", () => ({
  default: {
    get: (...args) => mockApiGet(...args),
    post: (...args) => mockApiPost(...args),
    put: (...args) => mockApiPut(...args),
  },
  getStoredAccessToken: () => null,
}));

let mockAuthUser = {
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
    user: mockAuthUser,
    isAuthenticated: true,
    updateUser: vi.fn(),
    logout: vi.fn(),
  }),
}));

vi.mock("react-hot-toast", () => ({
  default: Object.assign(vi.fn(), {
    success: vi.fn(),
    error: vi.fn(),
  }),
}));

const renderRoute = (ui, route, pathPattern) =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <LanguageProvider>
        <GameAudioProvider>
          {pathPattern ? (
            <Routes>
              <Route path={pathPattern} element={ui} />
            </Routes>
          ) : (
            ui
          )}
        </GameAudioProvider>
      </LanguageProvider>
    </MemoryRouter>
  );

const resetApiMocks = () => {
  vi.clearAllMocks();
  mockApiGet.mockReset();
  mockApiPost.mockReset();
  mockApiPut.mockReset();
};

describe("VerifyEmail page states and resend flow", () => {
  beforeEach(() => {
    resetApiMocks();
    mockAuthUser = { ...mockAuthUser, role: "student" };
  });

  it("shows verified confirmation when token succeeds", async () => {
    mockApiGet.mockResolvedValueOnce({ data: { success: true } });

    renderRoute(<VerifyEmail />, "/verify-email/token-success-1", "/verify-email/:token");

    expect(await screen.findByText("Email Verified!")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /continue to login/i })).toHaveAttribute("href", "/login");
  });

  it("handles 400 invalid token and submits resend-verification form", async () => {
    mockApiGet.mockRejectedValueOnce({ response: { status: 400, data: { message: "Invalid link" } } });
    mockApiPost.mockResolvedValueOnce({ data: { success: true } });

    renderRoute(<VerifyEmail />, "/verify-email/token-invalid-1", "/verify-email/:token");

    expect(await screen.findByText("Verification Unsuccessful")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText(/email address/i), {
      target: { value: "tara@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /resend verification email/i }));

    await waitFor(() => {
      expect(mockApiPost).toHaveBeenCalledWith("/auth/resend-verification", {
        email: "tara@example.com",
        language: "en",
      });
    });
  });

  it("handles 429 rate limits and network retry cleanly", async () => {
    mockApiGet.mockRejectedValueOnce({ response: { status: 429, data: { message: "Too many verification tries" } } });

    renderRoute(<VerifyEmail />, "/verify-email/token-429-1", "/verify-email/:token");
    expect(await screen.findAllByText("Too many verification tries")).not.toHaveLength(0);
    expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument();
  });

  it("handles network error and retries verification successfully", async () => {
    mockApiGet
      .mockRejectedValueOnce(new Error("Network Error"))
      .mockResolvedValueOnce({ data: { success: true } });

    renderRoute(<VerifyEmail />, "/verify-email/token-net-1", "/verify-email/:token");
    expect(await screen.findAllByText(/unable to connect to the server/i)).not.toHaveLength(0);

    fireEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(await screen.findByText("Email Verified!")).toBeInTheDocument();
  });
});

describe("ResetPassword page flows", () => {
  beforeEach(() => {
    resetApiMocks();
  });

  it("shows invalid reset link card when token check fails", async () => {
    mockApiGet.mockRejectedValueOnce({ response: { status: 400 } });

    renderRoute(<ResetPassword />, "/reset-password/bad-reset-token", "/reset-password/:token");

    expect(await screen.findByText("Invalid or Expired Link")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /request new reset link/i })).toHaveAttribute(
      "href",
      "/forgot-password"
    );
  });

  it("resets password successfully for valid token", async () => {
    mockApiGet.mockResolvedValueOnce({ data: { valid: true } });
    mockApiPost.mockResolvedValueOnce({ data: { success: true } });

    renderRoute(<ResetPassword />, "/reset-password/good-reset-token", "/reset-password/:token");

    const newPwd = await screen.findByPlaceholderText("New Password");
    const confirmPwd = screen.getByPlaceholderText("Confirm New Password");
    fireEvent.change(newPwd, { target: { value: "Strong!123" } });
    fireEvent.change(confirmPwd, { target: { value: "Strong!123" } });
    fireEvent.click(screen.getByRole("button", { name: "Reset Password" }));

    await waitFor(() => {
      expect(mockApiPost).toHaveBeenCalledWith("/auth/reset-password/good-reset-token", {
        password: "Strong!123",
      });
    });
    expect(await screen.findByText("Password Reset Complete")).toBeInTheDocument();
  });
});

describe("Dashboard and AdminUsers pages", () => {
  beforeEach(() => {
    resetApiMocks();
  });

  it("renders Dashboard modules, Knowledge Hub preview, and opens Trophy Chest", async () => {
    mockApiGet.mockImplementation((url) => {
      if (url === "/modules/progress/summary") {
        return Promise.resolve({
          data: {
            success: true,
            stats: {
              points: 150,
              level: 2,
              badges: [{ name: "Safety Guardian", moduleSlug: "my-safety-and-identity", tier: "gold" }],
              completedCount: 1,
              totalModules: 1,
            },
          },
        });
      }
      if (url === "/modules") {
        return Promise.resolve({
          data: {
            success: true,
            modules: [
              {
                _id: "m1",
                title: "My Safety & Identity",
                slug: "my-safety-and-identity",
                description: "Stay safe",
                order: 1,
                requiredLevel: 1,
                pointsReward: 50,
                userProgress: { completed: true },
              },
            ],
          },
        });
      }
      if (url === "/knowledge") {
        return Promise.resolve({
          data: {
            success: true,
            articles: [{ _id: "a1", title: "Child Rights Guide", category: "article", content: "Guide" }],
          },
        });
      }
      if (url === "/feedback/my") {
        return Promise.resolve({ data: { success: true, feedbacks: [] } });
      }
      return Promise.resolve({ data: { success: false } });
    });

    renderRoute(<Dashboard />, "/dashboard");

    expect(await screen.findAllByText("My Safety & Identity")).not.toHaveLength(0);
    expect(screen.getByText("Child Rights Guide")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /trophy chest/i }));
    expect(await screen.findByLabelText("Close Trophy Chest")).toBeInTheDocument();
  });

  it("renders AdminUsers and auto-filters immediately when role changes", async () => {
    mockAuthUser = { ...mockAuthUser, name: "Admin One", role: "admin" };
    mockApiGet.mockImplementation((url) => {
      if (url.includes("role=student")) {
        return Promise.resolve({
          data: {
            success: true,
            users: [{ _id: "u2", name: "Filtered Student", email: "s@test.local", role: "student", level: 1, points: 20, badges: [], completedModules: 0 }],
            total: 1,
            pages: 1,
          },
        });
      }
      return Promise.resolve({
        data: {
          success: true,
          users: [
            { _id: "u1", name: "Admin One", email: "admin@test.local", role: "admin", level: 1, points: 0, badges: [], completedModules: 0 },
            { _id: "u2", name: "Filtered Student", email: "s@test.local", role: "student", level: 1, points: 20, badges: [], completedModules: 0 },
          ],
          total: 2,
          pages: 1,
        },
      });
    });

    renderRoute(<AdminUsers />, "/admin/users");

    expect(await screen.findByText("All Users (2)")).toBeInTheDocument();
    expect(screen.getByText("Filtered Student")).toBeInTheDocument();

    fireEvent.change(screen.getByRole("combobox"), { target: { value: "student" } });

    await waitFor(() => {
      expect(mockApiGet).toHaveBeenCalledWith(expect.stringContaining("role=student"));
      expect(screen.getByText("All Users (1)")).toBeInTheDocument();
    });
  });
});
