import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import ProtectedRoute from "./ProtectedRoute";

function renderAuthenticatedShell() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route
          path="/login"
          element={<><p>Login screen</p><Link to="/">Revisit dashboard</Link></>}
        />
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/" element={<p>Dashboard test view</p>} />
          <Route path="/products" element={<p>Products test view</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("vetcareToken", "test-token");
  localStorage.setItem("vetcareUser", JSON.stringify({ name: "Alex Rivera", email: "alex@example.test" }));
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ user: { name: "Alex Rivera", email: "alex@example.test" } })
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("keeps all existing sidebar destinations and uses the signed-in user's details", async () => {
  renderAuthenticatedShell();
  expect(await screen.findByText("Dashboard test view")).toBeInTheDocument();

  const sidebar = screen.getByRole("navigation", { name: /workspace/i });
  const destinations = {
    Dashboard: "/",
    Products: "/products",
    Medicines: "/medicines",
    "Animal Feed": "/animal-feed",
    Inventory: "/inventory",
    "Stock Batches": "/stock-batches",
    "Stock History": "/stock-history",
    Suppliers: "/suppliers",
    Sales: "/sales",
    Reports: "/reports"
  };

  Object.entries(destinations).forEach(([label, path]) => {
    expect(within(sidebar).getByRole("link", { name: new RegExp(label, "i") })).toHaveAttribute("href", path);
  });
  expect(screen.getAllByText("Alex Rivera").length).toBeGreaterThan(0);
});

test("the responsive sidebar opens and closes from its toggle and navigation links", async () => {
  renderAuthenticatedShell();
  await screen.findByText("Dashboard test view");

  const toggle = screen.getByRole("button", { name: /open navigation menu/i });
  await userEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");

  await userEvent.click(screen.getByRole("link", { name: /products/i }));
  expect(await screen.findByText("Products test view")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /open navigation menu/i })).toHaveAttribute("aria-expanded", "false");
});

test("logout clears the real auth keys, returns to login, and blocks a later dashboard visit", async () => {
  renderAuthenticatedShell();
  expect(await screen.findByText("Dashboard test view")).toBeInTheDocument();
  expect(localStorage.getItem("vetcareToken")).toBe("test-token");

  await userEvent.click(screen.getByRole("button", { name: /log out/i }));

  expect(localStorage.getItem("vetcareToken")).toBeNull();
  expect(localStorage.getItem("vetcareUser")).toBeNull();
  expect(await screen.findByText("Login screen")).toBeInTheDocument();

  await userEvent.click(screen.getByRole("link", { name: /revisit dashboard/i }));
  expect(await screen.findByText("Login screen")).toBeInTheDocument();
  expect(screen.queryByText("Dashboard test view")).not.toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledTimes(1);
});
