# VetCare Frontend Design Guide

## Product character
VetCare should feel like a calm, capable workspace for a veterinary retail operation: practical, trustworthy, precise, warm, and quietly premium. The interface serves medicines, animal feed, supplements, inventory batches, expiry tracking, suppliers, sales records, and reporting. Design decisions should make those real workflows easier to understand.

## Visual principles
1. **One recognizable accent:** forest green leads actions and selected states. Warm stone/off-white surfaces and graphite text provide structure. Avoid competing accent colors.
2. **Subtle texture, not decoration:** use a low-contrast organic grain/paper treatment where it improves depth. Never use a visible background grid or texture behind dense tables/forms.
3. **Typography with hierarchy:** Parkinsans for headings and interface text when available, with system sans-serif fallbacks. Use restrained weights and comfortable line-height.
4. **Useful components:** cards exist to group meaningful information, not to fill space. Prefer clear sections, aligned data, and intentional whitespace.
5. **Buttons:** distinguish primary, secondary, quiet, destructive, loading, and disabled states. Use consistent height, spacing, focus rings, and hover feedback.
6. **Status labels:** retain compact status indicators where they convey stock, expiry, or transaction state. Avoid decorative pill labels.
7. **Motion:** small, purposeful transitions only. Respect prefers-reduced-motion.
8. **Responsive first:** preserve readable tables with intentional horizontal scrolling or mobile alternatives; prevent page-level horizontal overflow.

## Suggested palette
- Forest: #246B4B
- Deep forest: #194D37
- Forest wash: #E8F1EB
- Soft sage: #B9D1C0
- Warm paper: #F7F5EF
- Stone: #E8E4DA
- Graphite: #292E2B
- Muted text: #68716B
- White: #FFFEFB

Use color sparingly. Warning and destructive states may retain semantic amber/red treatment for clarity and must not be confused with the brand accent.

## Reference library and adaptation
- **Meta Astryx:** inspect its system-level organization and theming approach; check React 19 compatibility and actual value before adopting.
- **shadcn/ui:** use as a reference for accessible component anatomy and variants; do not migrate the current app or add packages without a demonstrated need.
- **Tremor:** study dashboard composition, chart readability, and analytical hierarchy. Keep existing data contracts and use the current stack.
- **Magic UI / Aceternity UI:** use only when a subtle effect reinforces the product story; avoid spectacle.
- **Unslop:** use as a critique checklist against generic gradients, grids, repetitive cards, fake metrics, and template-like hero sections.
- **Vercel Commerce:** archived; use only for historical layout inspiration.
- **ThreeUI / Folvra:** study typography, whitespace, narrative pacing, and premium editorial composition.

## Page design priorities
- **Welcome:** communicate the actual product in plain language; use real product workflows and clearly label any illustrative visual. Avoid fake macOS chrome and floating metric cards. Give the page a strong hero, clear product capabilities, a credible interface preview, a contrasting dark editorial section, and a purposeful closing CTA.
- **Login:** maintain the existing sign-in form, API call, password visibility control, validation, loading/error behavior, and navigation. Improve visual hierarchy only.
- **Authenticated shell:** make navigation, active route, account identity, and page context clear without changing routing or logout behavior.
- **Dashboard:** present only values derived from existing context data. Keep loading/error/empty states. Prioritize stock attention, current catalogue, suppliers, and recorded sales.
- **Catalogue and operations pages:** improve table density, form hierarchy, empty states, and mobile access without changing CRUD behavior or API data.
- **Inventory, batches, and history:** make quantity, expiry, and stock movement status scannable while retaining source fields and semantics.
- **Reports:** prioritize legibility and honest visualization of available data. Never fabricate chart values.

## Quality checklist
- No purple gradients or decorative grid backgrounds.
- No unsupported claims, fabricated metrics, or fake live-data labels.
- No broken routes, changed handlers, altered API payloads, or changed auth behavior.
- No dependency changes without approval.
- Keyboard focus and semantic structure preserved.
- Desktop, tablet, and mobile layouts checked.
- Existing tests and production build run where possible, with results documented.
