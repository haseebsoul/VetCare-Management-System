# VetCare Global Design System Implementation Plan

> **For agentic workers:** Execute as focused visual-only tasks and verify after each task.

**Goal:** Give every VetCare frontend route one coherent Stone, Walnut, Graphite, Cobalt, and Aqua visual identity.

**Architecture:** Add semantic design tokens in a final-loaded shared stylesheet, then replace old literal colors in all frontend CSS with those tokens. Keep JSX behavior, route definitions, state, handlers, authentication, APIs, and dependencies unchanged.

**Tech Stack:** Existing Create React App, React, plain CSS, Jest/React Testing Library.

**Spec:** User request in this conversation, “VetCare — Global Design System Transformation”.

## Global Constraints

- Use only Stone, Walnut, Graphite, Cobalt, and Aqua color families.
- Preserve all routes, content, component logic, state, callbacks, APIs, authentication, and dependencies.
- Keep responsive styles, keyboard focus, and reduced-motion support.
- Run all frontend tests, production build, and desktop/tablet/mobile visual review.

## Review Focus

- Existing management pages rely on broad App.css rules; confirm the tokenized CSS remains legible.
- Preserve contrast for body text, controls, focus states, and status badges.
- Inspect the landing page’s dark sections and photographic overlays after hue replacement.
- Confirm no lime, green, red, purple, or unrelated legacy color literals remain in frontend CSS.

---

### Task 1: Shared palette tokens

**Files:** Create `frontend/src/design-system.css`; modify `frontend/src/index.js` only to load the shared stylesheet last.

- [x] Define semantic ramps and roles for surfaces, text, borders, actions, states, and focus.
- [x] Load the stylesheet after current style imports to keep token rules authoritative.

### Task 2: Tokenize all frontend styles

**Files:** All 21 current `frontend/src/**/*.css` files.

- [x] Replace old literal color values with family ramp variables, preserving alpha and semantic intent.
- [x] Keep photo assets and non-color presentation unchanged.
- [x] Search styles for legacy green/lime and unrelated color families.

### Task 3: Verify appearance and behavior

**Files:** No functional files.

- [x] Run full frontend tests and production build.
- [x] Review `/welcome`, `/login`, `/`, and representative management screens at desktop, tablet, and mobile widths.
- [x] Report any remaining warnings or visual limitations.
