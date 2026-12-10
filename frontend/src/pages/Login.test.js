import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Login from "./Login";
import { loginUser } from "../services/api";

jest.mock("../services/api", () => ({ loginUser: jest.fn() }));

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<p>Dashboard route</p>} />
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});

test("submits valid email and password, stores the backend session, and navigates to the dashboard", async () => {
  loginUser.mockResolvedValue({
    token: "backend-issued-jwt",
    user: { id: "admin-1", name: "Alex", email: "admin@vetcare.test" },
    organization: { id: "org-1", name: "Test Veterinary Shop", slug: "test-veterinary-shop", plan: "free", timezone: "UTC" }
  });

  renderLogin();
  await userEvent.type(screen.getByLabelText(/email address/i), "admin@vetcare.test");
  await userEvent.type(screen.getByLabelText(/^password$/i), "correct-horse-battery");
  await act(async () => {
    await userEvent.click(screen.getByRole("button", { name: /sign in/i }));
  });
  expect(await screen.findByText("Dashboard route")).toBeInTheDocument();

  expect(loginUser).toHaveBeenCalledWith({ email: "admin@vetcare.test", password: "correct-horse-battery" });
  expect(localStorage.getItem("vetcareToken")).toBe("backend-issued-jwt");
  expect(JSON.parse(localStorage.getItem("vetcareUser"))).toEqual({
    id: "admin-1",
    name: "Alex",
    email: "admin@vetcare.test"
  });
  expect(JSON.parse(localStorage.getItem("vetcareOrganization"))).toEqual({
    id: "org-1",
    name: "Test Veterinary Shop",
    slug: "test-veterinary-shop",
    plan: "free",
    timezone: "UTC"
  });
});

test("shows the backend error for invalid credentials and stores no session", async () => {
  loginUser.mockRejectedValue(new Error("Invalid email or password."));

  renderLogin();
  await userEvent.type(screen.getByLabelText(/email address/i), "admin@vetcare.test");
  await userEvent.type(screen.getByLabelText(/^password$/i), "incorrect-password");
  await act(async () => {
    await userEvent.click(screen.getByRole("button", { name: /sign in/i }));
  });

  expect(await screen.findByRole("alert")).toHaveTextContent("Invalid email or password.");
  expect(localStorage.getItem("vetcareToken")).toBeNull();
  expect(localStorage.getItem("vetcareUser")).toBeNull();
});

test("requires email and password before calling the login API", async () => {
  renderLogin();
  const form = screen.getByRole("button", { name: /sign in/i }).closest("form");

  expect(form.checkValidity()).toBe(false);
  await userEvent.click(screen.getByRole("button", { name: /sign in/i }));

  expect(loginUser).not.toHaveBeenCalled();
  expect(screen.getByRole("alert")).toHaveTextContent(/enter your email address and password/i);
});

test("toggles password visibility without changing its value", async () => {
  renderLogin();
  const password = screen.getByLabelText(/^password$/i);
  await userEvent.type(password, "my-secret-password");

  await userEvent.click(screen.getByRole("button", { name: /show password/i }));
  expect(password).toHaveAttribute("type", "text");
  expect(password).toHaveValue("my-secret-password");

  await userEvent.click(screen.getByRole("button", { name: /hide password/i }));
  expect(password).toHaveAttribute("type", "password");
});

test("shows a disabled loading state while the backend login is pending", async () => {
  let finishLogin;
  loginUser.mockReturnValue(new Promise(resolve => { finishLogin = resolve; }));

  renderLogin();
  await userEvent.type(screen.getByLabelText(/email address/i), "admin@vetcare.test");
  await userEvent.type(screen.getByLabelText(/^password$/i), "valid-password");
  await userEvent.click(screen.getByRole("button", { name: /sign in/i }));

  expect(screen.getByRole("button", { name: /signing in/i })).toBeDisabled();
  await act(async () => {
    finishLogin({
      token: "backend-issued-jwt",
      user: { id: "admin-1", name: "Alex", email: "admin@vetcare.test" },
      organization: { id: "org-1", name: "Test Veterinary Shop", slug: "test-veterinary-shop", plan: "free", timezone: "UTC" }
    });
  });
});

test("sets a VetCare sign-in page title and restores the prior title when leaving", () => {
  const previousTitle = document.title;
  const { unmount } = renderLogin();

  expect(document.title).toBe("VetCare Shop Sign In");
  unmount();
  expect(document.title).toBe(previousTitle);
});
