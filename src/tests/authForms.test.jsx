import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import { LanguageProvider } from "../context/LanguageContext";

const mockNavigate = vi.fn();
const mockLogin = vi.fn();
const mockApiPost = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    user: null,
    isAuthenticated: false,
    login: mockLogin,
  }),
}));

vi.mock("../api/axios", () => ({
  default: {
    post: (...args) => mockApiPost(...args),
    put: vi.fn(),
    get: vi.fn(),
  },
}));

vi.mock("react-hot-toast", () => {
  const toastFn = Object.assign(vi.fn(), {
    success: vi.fn(),
    error: vi.fn(),
  });
  return { default: toastFn };
});

const renderWithProviders = (ui, route = "/login") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <LanguageProvider>{ui}</LanguageProvider>
    </MemoryRouter>
  );

describe("Login form validation and submission", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows validation errors for empty/invalid fields without calling login API", async () => {
    renderWithProviders(<Login />, "/login");

    fireEvent.click(screen.getByRole("button", { name: /let's go/i }));
    expect(await screen.findByText("Email is required.")).toBeInTheDocument();
    expect(screen.getByText("Password is required.")).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();

    fireEvent.change(screen.getByPlaceholderText("Email address"), {
      target: { name: "email", value: "not-an-email" },
    });
    fireEvent.click(screen.getByRole("button", { name: /let's go/i }));
    expect(await screen.findByText("Enter a valid email address.")).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it("submits valid student credentials and navigates to dashboard", async () => {
    mockLogin.mockResolvedValueOnce({
      success: true,
      user: { _id: "u1", role: "student", name: "Tara" },
    });

    renderWithProviders(<Login />, "/login");

    fireEvent.change(screen.getByPlaceholderText("Email address"), {
      target: { name: "email", value: "tara@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { name: "password", value: "Strong!123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /let's go/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: "tara@example.com",
        password: "Strong!123",
        rememberMe: false,
      });
      expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
    });
  });

  it("displays invalid credentials modal and unverified email verification prompt", async () => {
    mockLogin.mockRejectedValueOnce({
      response: { status: 401, data: { code: "INVALID_CREDENTIALS" } },
    });

    renderWithProviders(<Login />, "/login");
    fireEvent.change(screen.getByPlaceholderText("Email address"), {
      target: { name: "email", value: "tara@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { name: "password", value: "Wrong!123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /let's go/i }));

    expect(await screen.findByText("Login Failed")).toBeInTheDocument();
    expect(screen.getByText("The email or password you entered is incorrect.")).toBeInTheDocument();

    mockLogin.mockRejectedValueOnce({
      response: { status: 403, data: { code: "EMAIL_NOT_VERIFIED" } },
    });
    fireEvent.click(screen.getByRole("button", { name: /let's go/i }));
    expect(await screen.findByRole("button", { name: /resend verification email/i })).toBeInTheDocument();
  });
});

describe("Signup form validation and registration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("validates required name, strong password, matching confirmation, admin code, and terms", async () => {
    renderWithProviders(<Signup />, "/signup");

    fireEvent.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByText("Full name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email is required.")).toBeInTheDocument();
    expect(screen.getByText("Password must meet all security requirements.")).toBeInTheDocument();
    expect(screen.getByText("Please accept the Terms & Conditions to continue.")).toBeInTheDocument();

    // Select admin role and verify admin code requirement
    fireEvent.click(screen.getByRole("radio", { name: /^admin$/i }));
    fireEvent.change(screen.getByPlaceholderText("Full name"), {
      target: { name: "name", value: "Aarav" },
    });
    fireEvent.change(screen.getByPlaceholderText("Email address"), {
      target: { name: "email", value: "aarav@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { name: "password", value: "Strong!123" },
    });
    fireEvent.change(screen.getByPlaceholderText("Confirm password"), {
      target: { name: "confirmPassword", value: "Mismatch!123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    expect(await screen.findByText("Passwords do not match.")).toBeInTheDocument();
    expect(screen.getByText("Admin authorization code is required for Admin registration.")).toBeInTheDocument();
    expect(mockApiPost).not.toHaveBeenCalled();
  });

  it("submits valid student registration and navigates to login", async () => {
    mockApiPost.mockResolvedValueOnce({
      data: { success: true, emailVerificationSent: false, emailConfigured: false },
    });

    renderWithProviders(<Signup />, "/signup");
    fireEvent.change(screen.getByPlaceholderText("Full name"), {
      target: { name: "name", value: "Meera Explorer" },
    });
    fireEvent.change(screen.getByPlaceholderText("Email address"), {
      target: { name: "email", value: "meera@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { name: "password", value: "Strong!123" },
    });
    fireEvent.change(screen.getByPlaceholderText("Confirm password"), {
      target: { name: "confirmPassword", value: "Strong!123" },
    });
    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[0]);
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    await waitFor(() => {
      expect(mockApiPost).toHaveBeenCalledWith(
        "/auth/signup",
        expect.objectContaining({
          name: "Meera Explorer",
          email: "meera@example.com",
          role: "user",
          language: "en",
        })
      );
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });
  });
});
