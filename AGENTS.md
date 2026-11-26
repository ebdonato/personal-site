# AGENTS.md

Personal one-page portfolio: React 19 + TypeScript + Vite 7 + Tailwind CSS v4. No tests, no CI, no backend.

## Commands

- `npm run dev` — dev server
- `npm run build` — typecheck + build (`tsc -b && vite build`); this is the only typecheck step
- `npm run lint` — ESLint (flat config)
- Node `>=20 <23` (see `engines` in package.json; `.node-version` pins 20)

## Architecture

- The entire site is `src/App.tsx` — a single component. There are no routes, no state management, no other components.
- Content is bilingual (pt/en) in the inline `content` object in `App.tsx`. **Edit both locales together.** Language is read from the `?lang=` URL param and updated via `history.replaceState` — there is no i18n library.
- **Work experience is not in `App.tsx`.** It comes from the CV markdown in the public repo `ebdonato/card-tui` (`data/cv-eduardo-donato-{pt,en}.md`). `cv-plugin.ts` fetches it from card-tui's `main` at build time, parses the "### **Company** | Role" / "#### _period, location_" / "- bullet" blocks, and exposes them as the `virtual:cv` module (types in `src/cv.d.ts`). To change a role, edit the CV in card-tui, then re-run this repo's deploy workflow. `CV_DIR=../card-tui/data npm run dev` previews local, unpushed CV edits. `src/data/cv/` is an offline fallback snapshot, used only outside CI; in CI a failed fetch fails the build.
- Skill chips link to the timeline: `rolesUsingSkill` in `App.tsx` matches each skill label (whole word, case-insensitive) against the CV role titles and bullets. Hovering, focusing or tapping a chip highlights the matching roles. Chips with no match render as plain labels. When a skill appears in the CV under different wording, add the CV's wording to `skillAliases` rather than renaming the skill.
- The timeline's scroll-drawn line and dots are pure CSS (`.timeline-progress` / `.timeline-dot` with `animation-timeline: view()` in `index.css`). The theme and language switches use View Transitions; `data-transition="language"` on `<html>` selects the language crossfade.
- Tailwind v4 with CSS-first config: no `tailwind.config.*` exists. Global config lives in `src/index.css` (`@import "tailwindcss"` + `@custom-variant dark` + `@theme`). The `@theme` block sets the fonts (Geist / Geist Mono, self-hosted via `@fontsource-variable/*`) and the motion tokens: `ease-out-strong`, `animate-enter` (page entrance, staggered with `[animation-delay:…]`), `animate-fade-in` (reduced-motion fallback). Reuse these instead of adding new curves or durations.
- Dark mode is **class-based**, not media-based: `App.tsx` toggles a `dark` class on an inner wrapper `<div>` (not on `<html>`), driven by a `useState` initialized from `prefers-color-scheme`. Use `dark:` utilities; do not add a separate theme system.
- `src/App.css` is **dead code** — leftover Vite template styles, never imported. Do not add styles to it; use Tailwind utilities or `index.css`.
- `public/eu.png` is the profile photo / favicon, referenced as `/eu.png`.

## Conventions / gotchas

- `tsconfig.app.json` enables `verbatimModuleSyntax` — always use `import type` for type-only imports — and `erasableSyntaxOnly` — no enums, namespaces, or parameter properties. Unused locals/parameters also fail the build.
- ESLint only lints `**/*.{ts,tsx}`; `dist` is ignored.
- No formatter (Prettier) is configured — match existing file style (2-space indent, double quotes in `App.tsx`).
- README is in Portuguese; UI copy exists in both pt and en.
