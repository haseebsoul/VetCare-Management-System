import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "fs";
import path from "path";
import App from "./App";

test("the public welcome route renders all eight landing sections", () => {
  render(
    <MemoryRouter initialEntries={["/welcome"]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole("heading", { name: /better stock.*more room for care/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /everything that keeps animal care moving/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /a good place for every kind of care/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /know what is on the shelf/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /good records travel with every delivery/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /a little more order behind the counter/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /see the shape of your shop/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /a few useful details/i })).toBeInTheDocument();
});

test("the existing dashboard route remains protected and sends signed-out users to login", async () => {
  localStorage.removeItem("vetcareToken");

  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  expect(await screen.findByRole("heading", { name: /welcome back/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument();
});

test("login and create-shop calls to action use their correct public routes", () => {
  render(
    <MemoryRouter initialEntries={["/welcome"]}>
      <App />
    </MemoryRouter>
  );

  screen.getAllByRole("link", { name: /login/i }).forEach(link => {
    expect(link).toHaveAttribute("href", "/login");
  });

  const createShopLinks = screen
    .getAllByRole("link")
    .filter(link => link.getAttribute("href") === "/register");

  expect(createShopLinks.length).toBeGreaterThan(0);
  createShopLinks.forEach(link => {
    expect(link).toHaveAttribute("href", "/register");
  });
});

test("the navigation includes the requested sections and opens on mobile", async () => {
  render(
    <MemoryRouter initialEntries={["/welcome"]}>
      <App />
    </MemoryRouter>
  );

  const navigation = screen.getByRole("navigation", { name: /main navigation/i });
  ["Home", "Features", "Products", "Inventory", "About"].forEach(label => {
    expect(within(navigation).getByRole("link", { name: label, exact: true })).toBeInTheDocument();
  });
  const toggle = screen.getByRole("button", { name: /open navigation menu/i });
  await userEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(navigation).toHaveClass("is-open");
});

test("real veterinary imagery and illustrative workspace previews are present", () => {
  render(
    <MemoryRouter initialEntries={["/welcome"]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole("img", { name: /veterinarian gently examining a dog/i })).toHaveAttribute("src", "/assets/images/hero-vetcare.jpg");
  expect(screen.getByRole("img", { name: /veterinary medicines and vaccine bottles/i })).toHaveAttribute("src", "/assets/images/veterinary-medicines.jpg");
  expect(screen.getByRole("img", { name: /woman tending to a young calf/i })).toHaveAttribute("src", "/assets/images/livestock-care.jpg");
  expect(screen.getByLabelText(/illustrative vetcare dashboard preview/i)).toBeInTheDocument();
});

test("product, inventory, and batch sections explain the real shop workflows", async () => {
  render(
    <MemoryRouter initialEntries={["/welcome"]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText(/sample names and quantities shown for illustration only/i)).toBeInTheDocument();
  expect(screen.getByText(/available stock beside the minimum you set/i)).toBeInTheDocument();
  expect(screen.getByText(/receiving stock connected to the products/i)).toBeInTheDocument();
  const batchSummary = screen.getByText(/what can a batch record include/i);
  const batchDetails = batchSummary.closest("details");
  expect(batchDetails).not.toHaveAttribute("open");
  await userEvent.click(batchSummary);
  expect(batchDetails).toHaveAttribute("open");
});

test("operations, reports, FAQ, and footer complete the landing page", async () => {
  render(
    <MemoryRouter initialEntries={["/welcome"]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByLabelText(/illustrative supplier and stock movement preview/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/illustrative dashboard and reports preview/i)).toBeInTheDocument();
  const previewQuestion = screen.getByText(/does the page preview show live shop data/i);
  const faqItem = previewQuestion.closest("details");
  expect(faqItem).not.toHaveAttribute("open");
  await userEvent.click(previewQuestion);
  expect(faqItem).toHaveAttribute("open");
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /back to top/i })).toHaveAttribute("href", "#welcome-top");
});

test("landing page layouts include tablet and mobile breakpoints", () => {
  const stylesheets = [
    "pages/Welcome/Welcome.css",
    "components/landing/LandingNav/LandingNav.css",
    "components/landing/HeroSection/HeroSection.css",
    "components/landing/PlatformOverview/PlatformOverview.css",
    "components/landing/ProductShowcase/ProductShowcase.css",
    "components/landing/InventoryShowcase/InventoryShowcase.css",
    "components/landing/BatchStory/BatchStory.css",
    "components/landing/OperationsShowcase/OperationsShowcase.css",
    "components/landing/InsightsShowcase/InsightsShowcase.css",
    "components/landing/FinalCTA/FinalCTA.css",
    "components/landing/LandingFooter/LandingFooter.css"
  ];

  stylesheets.forEach(stylesheet => {
    const css = readFileSync(path.join(__dirname, stylesheet), "utf8");
    expect(css).toMatch(/@media\s*\(max-width:\s*(?:1050|960|900|760|720|680|600|420)px\)/);
  });
});
