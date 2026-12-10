# VetCare UI-only development rules

## Mission
Redesign the existing VetCare frontend into a distinctive, polished veterinary shop-management experience. Treat the current repository as the source of truth.

## Absolute scope boundary
This project task is UI-only. Do not modify backend files, database models, API endpoints/contracts, authentication, authorization, business calculations, data fetching, React context/state behavior, route definitions, form submission handlers, validation rules, or storage keys.

Allowed changes: JSX presentation markup when required for layout, CSS, typography, visual assets, responsive behavior, accessibility attributes, and frontend design documentation.

Do not add mock records or replace live data with illustrative data. Existing loading, error, empty, success, and permission states must remain truthful and functional.

## Required workflow
1. Inspect the current implementation and identify existing component contracts before editing.
2. Write a short page-by-page design plan and identify the exact files to change.
3. Preserve existing component props, handlers, route paths, data fields, and state behavior.
4. Implement one coherent design system and apply it consistently across public and authenticated pages.
5. Test at desktop, tablet, and mobile widths. Check keyboard focus, contrast, overflow, and reduced-motion behavior.
6. Run the existing frontend tests and production build when a runnable environment is available. Report actual results; never claim tests were run when they were not.
7. Review the diff and confirm that no backend, API, authentication, data, business-logic, or dependency files changed.

## Design direction
Use the design references and the project's actual veterinary-shop workflows as inspiration. Avoid generic AI-dashboard patterns, gratuitous gradients, decorative grids, excessive pills, fake browser-window mockups, floating cards, generic icon grids, and unsupported product claims.

Use a restrained forest-green-led palette with warm neutral surfaces and readable dark text. Add a subtle organic paper/grain texture rather than a visible grid. Buttons should have clear hierarchy, deliberate shape, strong contrast, and polished hover/focus/disabled states. Typography should be intentional and consistent.

Use Parkinsans as the preferred display/interface typeface only if it loads reliably; retain a robust system fallback. Do not add a dependency just for styling.

## Reference usage
- Meta Astryx: study complete UI-system organization; verify React compatibility before any use.
- shadcn/ui: component composition and accessibility patterns; do not install without need.
- Tremor: dashboard and data-visualization composition; adapt to the current stack rather than importing its framework assumptions.
- Magic UI and Aceternity UI: restrained motion/effect inspiration only.
- Unslop: anti-generic design critique.
- Vercel Commerce: archived reference only, not a foundation.
- ThreeUI / Folvra: premium typography, layout rhythm, and storytelling.

## Protected files
Do not change package.json, package-lock.json, backend/, API services, context/data logic, route configuration, authentication components' behavior, or environment files unless the user separately approves a specific change. If a visual change appears to require one of these, stop and explain why.

## Completion standard
A page is complete only when the real existing interactions and data states still work, the responsive layout is checked, and the relevant tests/build have been run or their inability to run is explicitly reported.
