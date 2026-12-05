# VetCare Frontend Redesign — Design

## Intent

Give VetCare a coherent, premium veterinary shop management identity. Add a substantial public landing page and redesign the existing authenticated pages so the product feels polished for both prospective shop owners and staff doing daily inventory work.

## Goals

- Add a public landing page at `/welcome` with eight meaningful sections: hero, platform overview, products, inventory, batches/history, suppliers/sales, dashboard/reports, and FAQ/final CTA/footer.
- Ensure landing page **Login** and **Get Started** actions navigate to the existing `/login` route.
- Preserve all current route paths, including `/` for the authenticated dashboard, `/login`, and all inventory management paths. Keep `ProtectedRoute`, authentication checks, navigation, API services, context, and data handlers in place.
- Redesign the existing dashboard, products, medicines, animal feed, inventory, batches, stock history, suppliers, sales, reports, login, and not-found views within the same visual system.
- Keep each page's visual styles in its own CSS file, and give each major reusable component its own JSX and CSS file. Keep shared resets, tokens, typography, and foundations in global CSS.
- Support desktop, tablet, and mobile layouts, keyboard focus, semantic markup, and reduced-motion preferences.
- Use no unsupported marketing statistics or fabricated product records.

## Non-goals

- No backend, database, authentication, route, API, business-rule, or context rewrites.
- No move or rename of existing pages, and no change to the existing root route.
- No migration away from Create React App or replacement of React Router.
- No full POS claims, unsupported reporting, or hardcoded sample data presented as live records.
- No heavy animation framework or Three.js dependency.
- No paid/watermarked stock imagery without a confirmed license.

## Current project and constraints

- Frontend is Create React App (`react-scripts` 5.0.1), React/React DOM 19.3.1, and React Router 7.18.7. Existing `npm start` and `npm run build` scripts remain the project workflow.
- `/` is currently the protected dashboard; `/login` is public; other management routes are nested beneath `ProtectedRoute` and `Layout`.
- Existing route page files contain functional UI and handlers for product CRUD, supplier save, and receiving stock. These remain the source of truth.
- `VetCareContext` loads products and suppliers from the backend. Its sales and transaction state currently starts empty and has no corresponding API load/record handlers, while some existing pages expect that data. Preserve this behavior and do not claim the landing page previews represent live sales/history unless real data is available.
- Git status was clean at inspection. No unrelated working changes were present.
- React 19 satisfies Astryx's stated React peer requirement, but this project uses CRA 5. Do not add Astryx or its StyleX build setup without confirming compatibility; the visual system will use the current React/CSS setup.
- Do not reuse template code. Treat external projects as design and architecture references; preserve required attribution if any licensed source is later copied.

## Approaches considered

1. **Chosen — Add `/welcome`; keep `/` as dashboard.** This preserves all established route paths and makes the landing page available without changing authentication behavior. Landing CTAs link to `/login`.
2. **Make `/` public and move dashboard to `/dashboard`.** This is conventional for marketing sites, but changes the existing root route and conflicts with the instruction to keep all routes unchanged.
3. **Redesign the authenticated app first and defer marketing.** This lowers short-term scope but does not deliver the requested eight-section landing page.

Approach 1 was selected by the user because preserving existing dashboard routes, authentication, and navigation is required.

## Visual direction

- Translate the Zenopay reference's bold hero type, restrained lime accent, dark/light contrast, whitespace, rounded product cards, and layered interface previews into a veterinary identity. Do not copy its fintech branding or composition literally.
- Use the Folvra reference for one restrained reveal/storytelling moment; keep the implementation CSS/React-based and usable without WebGL.
- Use original VetCare colors based on the supplied palette: charcoal `#060904`, lime `#AAEB3F`, soft neutral `#E9EAEA`, secondary neutral `#C2C2BD`, muted text `#55554F`, and optional earthy accent `#984037`. Check contrast and adjust shades where needed for readable text.
- Use realistic product UI compositions built from actual application fields and capabilities. Use supplied product records when rendering authenticated pages; landing demonstrations must be clearly illustrative and must not imply live data.
- For imagery, prioritize locally stored, properly licensed animal/veterinary photography. Check Shopify Burst availability and terms first. Use Adobe Stock only where a valid project license exists. If no approved image is available, use original CSS/SVG product illustrations and UI mockups instead of a watermarked preview or unstable remote image URL. Record any added asset source and license in `public/assets/IMAGE-SOURCES.md`.

## Reference notes

- [Meta Astryx](https://github.com/meta/astryx): component composition, accessible patterns, theming; MIT. React 19+ is compatible by version, but the project build tooling has not been assessed for Astryx/StyleX integration, so no dependency adoption is planned.
- [shadcn/ui](https://github.com/shadcn-ui/ui): customizable component principles; MIT. Reference only.
- [Tremor](https://github.com/tremorlabs/tremor): dashboard/chart presentation; Apache-2.0. Reference only; avoid adding it because no charting dependency is present and current app data is limited.
- [Magic UI](https://github.com/magicuidesign/magicui): restrained interaction ideas; MIT. Reference only; no animation dependency planned.
- [Unslop](https://github.com/heydamir/unslop): audit-first design direction, product-specific visual choices, and pass-based polish; CC BY 4.0. Reference only; no skill installation or code copying planned.
- [Vercel Commerce](https://github.com/vercel/commerce): product/catalog presentation patterns only. Repository README marks the project archived and deprecated; inspiration only, no foundation or code copying.
- [Aceternity UI](https://ui.aceternity.com/): creative visual effects as optional inspiration. No dependency or copying planned; the referenced GitHub URL did not resolve during inspection, so licensing remains unverified.
- [Cruip Open React Template](https://github.com/cruip/open-react-template): landing composition and spacing reference. Its README identifies GPL-3.0; visual reference only, no code copying.
- [Shadcn Dashboard](https://github.com/shadcndashboard/shadcndashboard): sidebar, tables, forms, and dashboard layout reference. Its README identifies MIT and asks for attribution; visual reference only, no code copying.
- [Zenopay Dribbble shot](https://dribbble.com/shots/27796401-Zenopay-Fintech-Platform-Digital-Payment-Landing-Page): reference URL was inaccessible to the browser tool; use the design characteristics named in this brief.
- [Folvra by ThreeUI](https://threeui.com/landing-pages/folvra): page describes an interactive commission story with a reveal and ledger flow using React, Three.js, and CSS. Use the storytelling cue selectively without adopting Three.js.
- [Shopify Burst](https://www.shopify.com/stock-photos) and [Adobe Stock](https://stock.adobe.com/): candidate image sources, subject to item-level license verification before local use.

## Page and component behavior

### Public landing page

Create a dedicated `/welcome` route outside the protected layout. Use page-level JSX/CSS plus focused components, each with a paired CSS file: landing navigation, hero, platform/capability section, product showcase, inventory showcase, batch/history section, supplier/sales section, dashboard/reports showcase, FAQ/final CTA, and footer. The navigation and both primary hero actions use React Router links to `/login`. Any FAQ interaction must be keyboard accessible; motion must respect `prefers-reduced-motion`.

The eight sections communicate only actual product functions: catalogue management, stock totals and minimum levels, received batch/expiry tracking, supplier records, basic sales as currently implemented, and dashboard/reporting views. Where an existing page is empty or its data is not connected, frame it as a product capability only if supported by current code; otherwise omit the claim or label the UI preview as illustrative.

### Authenticated application

Keep the existing route tree and page exports. Redesign the shared sidebar/header/content shell and pages in place. Preserve form props, React state, context hooks, data formatting, navigation destinations, callbacks, and CRUD operations. Keep current information hierarchy while improving density, spacing, responsive table handling, status badges, empty/error/loading states, and form/modal presentation. Do not make placeholder sales or transactions appear real.

### File organization

- Add a marketing page under a dedicated `src/pages/Welcome/` folder with `Welcome.jsx` and `Welcome.css`.
- Add major marketing components in focused folders under `src/components/landing/<Component>/`, each with `<Component>.jsx` and `<Component>.css`.
- Add page-specific CSS beside every current route page. Shared page components such as `PageHeader`, `StatCard`, forms, modal, sidebar, and navbar get paired CSS files where they are redesigned.
- Keep `index.css` for reset, typography, tokens, global accessibility and base elements. Keep `App.css` minimal or remove its broad UI rules once styles have been moved into their owners.
- Avoid splitting tiny decorative marks into standalone components.

## Acceptance checks

- `/welcome` loads without authentication and both Login/Get Started navigate to `/login`.
- `/` still goes through the same auth verification and opens the same dashboard; all existing paths and sidebar destinations remain unchanged.
- Existing product, supplier, and stock receiving interactions retain their handlers and API behavior.
- No marketing metrics or customer claims are fabricated; illustrative demo UI is clearly marked.
- No unlicensed, watermarked, or unstable external images are introduced; any real image is local and listed with its source/license.
- All pages and major components have paired JSX/CSS files, without an oversized global stylesheet.
- Responsive layout works at mobile and desktop widths, focus indicators are visible, and reduced-motion is respected.
- `npm run build` succeeds with the existing CRA scripts.

## Builder decisions

- Use plain CSS and current dependencies; no new UI, chart, icon, or animation package unless implementation reveals a specific missing capability.
- Use inline SVG/CSS icons or existing assets for visual marks.
- Use CSS plus a small React interaction where needed; avoid scroll hijacking and preserve normal document scrolling.
- Because the Dribbble screenshot was inaccessible and image licenses are not confirmed yet, implement the described style characteristics and defer any photo to verified assets.
