# VetCare Frontend Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a premium eight-section public landing page at `/welcome` and redesign the existing authenticated VetCare UI without changing routes, authentication, or business behavior.

**Architecture:** Keep Create React App, React Router, context, API services, and all current handlers. Organize new landing sections and redesigned major shared UI as paired JSX/CSS files; keep each route page's CSS next to its existing JSX. Deliver and verify the landing page first, then the app shell, then management pages in controlled groups.

**Tech Stack:** React 19, React Router 7, Create React App 5, plain CSS, existing React Testing Library/Jest setup.

**Spec:** `docs/superpowers/specs/2026-12-05-vetcare-frontend-redesign-design.md`

## Global Constraints

- `/welcome` is public; `/` and every existing route remain unchanged and protected as they are today.
- Landing page Login and Get Started actions navigate to `/login`.
- Do not alter backend code, routes, authentication, data flow, business rules, or existing page exports/paths.
- Do not introduce fabricated real-looking data, invalidly licensed images, new framework dependencies, or Three.js.
- Keep each page and major component's JSX and CSS separate; global CSS holds shared foundations only.
- Maintain responsive behavior, accessible focus, semantic controls, and `prefers-reduced-motion` support.
- Run the existing CRA build after each phase; run relevant tests and manual route/functionality checks requested by the user.

## Review Focus

- Direct navigation to `/welcome` while signed out must render the public page instead of redirecting to login.
- Both landing CTAs must reach `/login`, while protected `/` continues its current verification flow.
- Responsive navigation and tables must not cause horizontal page overflow on phone widths.
- Empty, loading, and API-error data states must remain legible without fake fallback records.
- Motion and decorative contrast must remain usable with reduced-motion and keyboard navigation.

---

## File map

### Create

- `frontend/src/pages/Welcome/Welcome.jsx` and `Welcome.css`
- `frontend/src/components/landing/LandingNav/{LandingNav.jsx,LandingNav.css}`
- `frontend/src/components/landing/HeroSection/{HeroSection.jsx,HeroSection.css}`
- `frontend/src/components/landing/PlatformOverview/{PlatformOverview.jsx,PlatformOverview.css}`
- `frontend/src/components/landing/ProductShowcase/{ProductShowcase.jsx,ProductShowcase.css}`
- `frontend/src/components/landing/InventoryShowcase/{InventoryShowcase.jsx,InventoryShowcase.css}`
- `frontend/src/components/landing/BatchStory/{BatchStory.jsx,BatchStory.css}`
- `frontend/src/components/landing/OperationsShowcase/{OperationsShowcase.jsx,OperationsShowcase.css}`
- `frontend/src/components/landing/InsightsShowcase/{InsightsShowcase.jsx,InsightsShowcase.css}`
- `frontend/src/components/landing/FinalCTA/{FinalCTA.jsx,FinalCTA.css}`
- `frontend/src/components/landing/LandingFooter/{LandingFooter.jsx,LandingFooter.css}`
- `frontend/src/pages/Welcome/Welcome.test.js` for public-route and CTA behavior.
- Page-level CSS beside each redesigned existing page and focused CSS beside redesigned major shared components.
- `frontend/src/pages/Medicines.css` and `frontend/src/pages/AnimalFeed.css` for route-specific wrappers around the shared Products page.

### Modify

- `frontend/src/App.jsx`: add `/welcome` outside the existing protected route/layout tree only.
- `frontend/src/index.css` and `frontend/src/App.css`: reduce to global foundations/tokens and shared non-component rules.
- `frontend/src/components/Layout.jsx`, `Sidebar.jsx`, `Navbar.jsx`, and `PageHeader.jsx`: redesign visuals while retaining links and logout behavior.
- `frontend/src/pages/Dashboard.jsx`, `Products.jsx`, `Inventory.jsx`, `StockBatches.jsx`, `StockHistory.jsx`, `Suppliers.jsx`, `Sales.jsx`, `Reports.jsx`, `Login.jsx`, and `NotFound.jsx`: add page-owned CSS and refine presentation while preserving existing state, props, handlers, context reads, and route behavior.
- `frontend/src/components/StatCard.jsx`, `SearchBar.jsx`, `Modal.jsx`, `ConfirmDialog.jsx`, `ProductForm.jsx`, `StockBatchForm.jsx`, `SupplierForm.jsx`, `SaleForm.jsx`: add paired styles where redesigned; preserve form contracts and behavior.
- `frontend/src/pages/Medicines.jsx` and `AnimalFeed.jsx`: retain their existing Products wrappers and route semantics; page-specific styling can be provided through the shared Products page based on its category prop.

---

## Phase 1 — Complete `/welcome` landing page

### Task 1: Add public route and landing page structure

**Files:** Modify `frontend/src/App.jsx`; create `frontend/src/pages/Welcome/Welcome.jsx`, `Welcome.css`, and `Welcome.test.js`.

- [ ] Add `/welcome` as a route sibling of `/login`, outside `ProtectedRoute`; do not edit existing route paths or nesting.
- [ ] Establish the `Welcome` page shell and semantic landmarks for the eight planned sections, with clear heading order. Keep the section content structural at this step; implement the actual designs in Tasks 2–4.
- [ ] Add RTL/Jest coverage that renders `App` at `/welcome` unauthenticated and confirms the public landing shell renders with its section landmarks. Add CTA assertions with the navigation/hero implementation in Task 2.
- [ ] Run `npm test -- --watchAll=false --runInBand src/pages/Welcome/Welcome.test.js`.
- [ ] Run `npm run build`.
- [ ] Manually open `/welcome`, `/login`, and `/` signed out; confirm welcome is public and protected dashboard redirects as before.

### Task 2: Build premium hero, navigation, and capability overview

**Files:** Create `LandingNav`, `HeroSection`, `PlatformOverview` component JSX/CSS pairs; modify welcome composition/styles.

- [ ] Create compact responsive navigation with VetCare identity and `/login` actions.
- [ ] Add RTL/Jest assertions that both Login and Get Started navigate to `/login`.
- [ ] Build the oversized headline and product-interface hero preview from CSS/HTML/SVG, with illustrative UI clearly identified and no invented metrics.
- [ ] Build a distinctive capabilities overview based on products, suppliers, inventory, batches, and reports capabilities represented by current code.
- [ ] Add polished hover/focus interactions and reduced-motion fallback.
- [ ] Run the phase 1 landing test and `npm run build`; inspect desktop/mobile screenshots or browser view and correct overflow.

### Task 3: Build products, inventory, and batches/history showcases

**Files:** Create `ProductShowcase`, `InventoryShowcase`, and `BatchStory` component JSX/CSS pairs.

- [ ] Show actual product fields and stock statuses through clearly illustrative previews; do not use live-looking hardcoded metrics.
- [ ] Explain minimum-level and batch/expiry concepts supported by the current pages.
- [ ] Use one lightweight reveal interaction that respects reduced motion and does not hijack scrolling.
- [ ] Run the landing routing test and `npm run build`; verify all section links and mobile layout.

### Task 4: Build operations, insights, FAQ, final CTA, and footer

**Files:** Create `OperationsShowcase`, `InsightsShowcase`, `FinalCTA`, and `LandingFooter` JSX/CSS pairs.

- [ ] Cover suppliers/basic sales and dashboard/reports while accurately reflecting current feature/data limitations.
- [ ] Add keyboard-accessible FAQ interaction, a final `/login` CTA, and a footer without invented contact details.
- [ ] Ensure eight substantial sections, balanced light/dark transitions, responsive composition, and reduced-motion support.
- [ ] Run all frontend tests and `npm run build`; manually verify all eight sections and both CTAs.

## Phase 2 — Redesign shared authenticated layout

### Task 5: Redesign shell and common page primitives

**Files:** Modify `Layout.jsx`, `Sidebar.jsx`, `Navbar.jsx`, `PageHeader.jsx`, `StatCard.jsx`, `SearchBar.jsx`, global CSS; add paired component CSS.

- [ ] Establish shared authenticated tokens and a premium charcoal/lime/neutral visual language without changing NavLink destinations, logout implementation, or content outlet.
- [ ] Build a responsive sidebar/header arrangement with accessible mobile navigation and current-route states.
- [ ] Preserve content readability and global focus styles; honor reduced motion.
- [ ] Run frontend tests and `npm run build`; manually verify authenticated shell and each existing sidebar link.

## Phase 3 — Redesign management pages individually

### Task 6: Dashboard and product catalogue pages

**Files:** `Dashboard.jsx`, `Products.jsx`, `Medicines.jsx`, `AnimalFeed.jsx`; paired page CSS; product page shared components as needed.

- [ ] Redesign dashboard cards, low-stock list, shop snapshot, and recent sales table using only current context values.
- [ ] Redesign product/medicine/feed catalogue and responsive toolbar/table, retaining existing search, category filter, create/edit/delete behavior and `ProductForm` contracts.
- [ ] Add loading/empty/error treatments only from existing state.
- [ ] Run relevant tests and `npm run build`; manually exercise product search, category filtering, add/edit/delete, and dashboard navigation against the existing backend when available.

### Task 7: Inventory, batches, and stock history

**Files:** `Inventory.jsx`, `StockBatches.jsx`, `StockHistory.jsx`; paired page CSS and batch/modal CSS.

- [ ] Refine inventory status presentation and make data tables work on narrow screens.
- [ ] Refine received-batch/expiry presentation and stock-receive dialog without changing save handlers.
- [ ] Preserve the history page's current empty state and do not fabricate transactions.
- [ ] Run relevant tests and `npm run build`; manually verify receive-stock UI and existing table states.

### Task 8: Suppliers, sales, and reports

**Files:** `Suppliers.jsx`, `Sales.jsx`, `Reports.jsx`; paired page CSS and supplier/sale form CSS.

- [ ] Redesign supplier cards, sales history/form, and reports summary while retaining current handlers and values.
- [ ] Preserve empty sales state and do not imply connected sales/transaction backend data where none exists.
- [ ] Run relevant tests and `npm run build`; manually verify supplier create/edit and any existing sale action without changing its data flow.

### Task 9: Login, not-found, forms, and final regression pass

**Files:** `Login.jsx`, `NotFound.jsx`, all modified forms/modals, page/component CSS.

- [ ] Polish login and not-found views while preserving login submission/loading/error handling and links.
- [ ] Ensure all forms, validation attributes, submit handlers, modal close actions, and keyboard behavior remain intact.
- [ ] Run all existing frontend tests and `npm run build`.
- [ ] Manually check `/welcome`, `/login`, signed-out protected navigation, and all management routes at desktop and mobile widths.
- [ ] Review changed files for unused imports, accidental business logic edits, missing JSX/CSS pairs, unlicensed assets, and horizontal overflow; summarize functionality that could not be verified if backend credentials/services are unavailable.

---

## Execution notes

- Work only one phase at a time. Finish its build and requested checks before starting the next phase.
- Stop and correct any compilation or route regression before continuing.
- Do not combine independent page redesigns into one enormous stylesheet or replace the existing page structure wholesale.
- Keep the original route JSX behavior and data contracts as the boundary for each visual change.
