---
name: Eduardo DONATO
description: Single-page bilingual professional profile — a quiet dossier of verifiable facts
colors:
  warm-paper: "#FAFAFA"
  white: "#ffffff"
  black: "#000000"
  ink-black: "oklch(14.5% 0 0)"
  graphite-100: "oklch(97% 0 0)"
  graphite-200: "oklch(92.2% 0 0)"
  graphite-300: "oklch(87% 0 0)"
  graphite-400: "oklch(70.8% 0 0)"
  graphite-500: "oklch(55.6% 0 0)"
  graphite-600: "oklch(43.9% 0 0)"
  graphite-700: "oklch(37.1% 0 0)"
  graphite-800: "oklch(26.9% 0 0)"
  graphite-900: "oklch(20.5% 0 0)"
  link-blue: "#0A66C2"
  link-blue-dark: "#3b82f6"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\""
    fontSize: "clamp(2.25rem, 1.5rem + 3.75vw, 3rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\""
    fontSize: "clamp(1.125rem, 1.05rem + 0.35vw, 1.25rem)"
    fontWeight: 500
    lineHeight: "1.75rem"
  body:
    fontFamily: "ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\""
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  body-small:
    fontFamily: "ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\""
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  label:
    fontFamily: "ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\""
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: "1rem"
    letterSpacing: "0.1em"
  meta:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
rounded:
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "64px"
components:
  button-outline:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite-700}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  button-outline-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  button-solid:
    backgroundColor: "{colors.graphite-900}"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  button-solid-hover:
    backgroundColor: "{colors.graphite-800}"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  chip-skill:
    backgroundColor: "{colors.graphite-100}"
    textColor: "{colors.graphite-700}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
  control-pill:
    backgroundColor: "{colors.graphite-200}"
    textColor: "{colors.graphite-500}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
---

# Design System: Eduardo DONATO

## Overview

**Creative North Star: "The Quiet Dossier"**

This system reads like a well-kept professional file: calm, factual, and unwilling to raise its voice. Hierarchy comes from scale, weight, and air — never from decoration. The page is a single centered column on warm paper, inked almost entirely in one graphite ramp, with a single functional accent held in reserve.

Density is deliberate. Sections breathe with generous vertical gaps, then tighten inside each entry so scanning feels like flipping index cards rather than scrolling a brochure. Mood adjectives: restrained, factual, calm. Confirmed visual anti-references: marketing gradients, hero carousels, glassmorphism, and any invented metric or testimonial treatment.

Both locales (PT/EN) and both themes (light/dark) are first-class expressions of the same world — the skeleton never changes, only the ink and paper swap.

**Key Characteristics:**
- Single-column dossier (`max-w-2xl` / 672px), centered, generous vertical rhythm
- Achromatic structure on a graphite scale; one accent (Link Blue) reserved for LinkedIn hover
- System sans hierarchy; monospace exclusively for employment period stamps
- Flat document surfaces; interactive controls carry a hairline shadow that deepens on hover
- Profile photo is both identity anchor and theme toggle
- Bilingual parity: identical layout in PT and EN

## Colors

The palette is almost monochrome — warm paper against pure graphite — with one brand-blue spark that never sits still.

### Primary
- **Ink Black** (oklch(14.5% 0 0) / neutral-950): Dark-mode canvas; the deepest structural tone. Not a text color in light mode.
- **Graphite-900** (oklch(20.5% 0 0)): Light-mode heading ink and the solid contact CTA fill. The anchor of the light theme.

### Tertiary
- **Link Blue** (#0A66C2): Appears only as the LinkedIn contact link's hover text color. Dark mode counterpart: #3b82f6. Never a resting color, never a background.

### Neutral
- **Warm Paper** (#FAFAFA): Light-mode page canvas — off-white, not clinical.
- **White** (#ffffff): Light-mode elevated surfaces (outline buttons); dark-mode primary text.
- **Graphite-100 → 900** (oklch 97% → 20.5%, 0 chroma): The full working ramp. Chips, borders, body text, headings, and the solid CTA all resolve from this single scale.
- **Graphite-400 / 500** (oklch 70.8% / 55.6%): The muted secondary ink — section headers, "at" connectors, footer meta, role line, dates. Applied asymmetrically so both themes clear 4.5:1: graphite-500 on paper, graphite-400 on ink. Never set text in graphite-400 on paper or graphite-500 on ink.
- **Black** (#000000): Outline-link hover text in light mode only — a hard tip past graphite-900.

### Named Rules
**The One Accent Rule.** Link Blue exists only as LinkedIn hover feedback (≤ a few hundred pixels on screen at any moment). Its rarity is the point. Static UI is 100% achromatic.

**The Single Ramp Rule.** Every non-accent color is a step on the graphite scale or one of the three absolutes (paper, white, black). No hue enters the system for decoration.

## Typography

**Display Font:** System sans (`ui-sans-serif, system-ui, sans-serif`, with emoji fallbacks)
**Body Font:** System sans (same stack)
**Label/Mono Font:** System mono (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas`, …) — dates only

**Character:** Utilitarian system stacks with nothing to prove. The pairing stays invisible so the facts carry the voice; weight and tracking do all the hierarchical work.

### Hierarchy
- **Display** (700, clamp 2.25–3rem, line-height 1, tracking -0.025em): The name "Eduardo DONATO". Bold, tight, left-anchored beside the portrait.
- **Headline** (500, clamp 1.125–1.25rem, line-height 1.75rem): Role line under the name, graphite-500 on paper (graphite-400 in dark mode) — quieter than the name by design.
- **Title** (600, 1rem): Experience role headings ("Software Engineer **at** Dock").
- **Body** (400, 1rem, line-height 1.625): Intro paragraph, graphite-600 on paper. Comfortable measure inside 672px (~65–75ch).
- **Body-small** (400, 0.875rem, line-height 1.25rem): Skill chips and button labels — single-line UI text. Experience descriptions use the same size with body leading (1.625) for multi-line readability.
- **Label** (700, 0.75rem, tracking 0.1em, uppercase): Section headers ("CORE SKILLS", "RECENT EXPERIENCE") in graphite-500 on paper (graphite-400 in dark mode), optionally paired with a 16px line icon.
- **Meta** (mono, 400, 0.875rem): Employment period stamps only.

### Named Rules
**The Mono Date Rule.** Monospace is reserved for employment periods. If it isn't a date range on the experience list, it isn't mono.

**The Uppercase Section Rule.** Section headers are always label-scale, bold, uppercase, tracked wide — they are filing tabs, not headlines.

## Layout

A single left-aligned reading column, `max-w-2xl` (672px), horizontally centered with a 24px (`px-6`) gutter. Vertical page padding is 48px on mobile and 96px at the `sm` breakpoint (640px).

Major sections separate with 64px (`mb-16`) of air; experience entries stack at 48px (`space-y-12`). The contact row is intentionally right-aligned against the left-anchored document — secondary exits sit opposite the primary reading edge. Contact controls wrap rather than shrink.

At `sm` (640px): the name steps up in size, the portrait grows 80→96px, page padding doubles, and experience headers gain a baseline row that right-aligns the mono period opposite the role line. Below `sm`, the period drops beneath the role as a block.

Density character: airy between sections, tight within an entry — dossier rhythm, not landing-page padding.

## Elevation & Depth

The document itself is flat. Depth exists only on things you can touch: contact controls, footer pills, and the portrait each carry a hairline resting shadow, then deepen one step on hover. Structural regions — header block, section stacks, rules — have no shadow at all.

### Shadow Vocabulary
- **Control hairline** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`): Resting state on contact links and footer control pills.
- **Control lift** (`box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`): Hover on contact links; resting state on the portrait.
- **Portrait lift** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): Portrait hover only.

### Named Rules
**The Response-Only Lift Rule.** Shadows answer intent. Resting shadows exist only as a one-step hairline on controls; everything else lifts strictly as a response to hover. Structural surfaces stay flat forever.

## Shapes

Three radii, three jobs. Interactive rectangles (contact buttons) sit at a gentle 8px (`rounded-lg`). Skill chips tighten to 6px (`rounded-md`). Anything that is a control in the footer or a face — portrait, language pill, theme pill — goes fully round (`rounded-full`).

Borders are 1px and appear only on controls and rules (chip edges, contact outlines, section `hr`s, footer top rule). No card containers, no clipped panels, no decorative geometry. The silhouette language is: quiet rounded rects for actions, full pills for toggles and the portrait, hairlines for division.

## Components

Character line: refined and restrained — controls that disappear until used.

### Buttons
- **Shape:** Gently rounded (8px / `rounded-lg`); footer controls are full pills (9999px).
- **Primary (solid):** Graphite-900 fill, white label, 8px 16px padding, 1px graphite-900 border, resting `shadow-sm`. Hover: fill drops to graphite-800. In dark mode the polarity flips (white fill, graphite-900 label, hover graphite-200). Used for the contact card CTA.
- **Outline contact link:** White fill, graphite-700 label, graphite-200 border, `shadow-sm`, 8px 16px padding. Hover: label to pure black, border to graphite-300, shadow steps up to `shadow-md`. Dark mode: graphite-900 fill, graphite-800 border, graphite-300 label.
- **Focus:** Custom `focus-visible` treatment: 2px solid graphite-500 outline with 2px offset in both themes (≥3:1 against both canvases) on every interactive control — contact links, footer pills, the portrait button, and the full-history link.
- **Secondary / Ghost:** None beyond the outline pattern above.

### Chips
- **Style:** Skill chips — graphite-100 fill, graphite-700 label, 6px radius, 4px 12px padding, 1px border at graphite-200/60. Dark: graphite-800/50 fill, graphite-300 label, graphite-700/50 border.
- **State:** Static (non-interactive metadata). Wrap in a flex row with 8px gaps.

### Cards / Containers
- **No cards.** Sections are divided by whitespace and hairline rules only. Do not introduce card chrome around experience or skills.

### Inputs / Fields
- None on this surface.

### Navigation
- No navigation bar. The contact link row is the de-facto nav: right-aligned, wrapping, outline + solid button pair. Footer carries language (Globe pill) and theme (Sun/Moon pill) controls — both full-round, graphite-200 fill, `shadow-sm`, hover to graphite-300.

### Signature Components
- **Portrait control:** Circular 80px (96px at `sm`) photo, 2px graphite-200 border, `shadow-md` resting / `shadow-lg` hover, scale 1.05 on hover. Clicking it toggles the theme; `title` announces the action. It is the only interactive image on the page.
- **Experience entry:** Role (title weight) + muted "at" (graphite-500 on paper / graphite-400 in dark) + company on one line; mono period right-aligned at `sm`+; body-small description beneath (relaxed leading). Entries have no hover chrome — content does not lift.
- **Section label:** Uppercase label + optional 16px Lucide icon (e.g. Code2 for skills), graphite-500 on paper (graphite-400 in dark mode).

## Do's and Don'ts

### Do:
- **Do** build hierarchy from the graphite scale, weight, and tracking — never from hue.
- **Do** keep Link Blue exclusively on LinkedIn hover feedback (One Accent Rule).
- **Do** set employment periods in the mono stack and right-align them against the role line at `sm`+.
- **Do** leave structural sections flat; shadow only controls and only in response (Response-Only Lift Rule).
- **Do** preserve the right-aligned contact row and footer control cluster as the counterweight to the left-anchored column.
- **Do** keep PT and EN layouts identical — parity is a brand commitment, not a translation layer.

### Don't:
- **Don't** use Link Blue (or any hue) as a resting color, background, or decoration.
- **Don't** add marketing gradients, glassmorphism, hero imagery, or decorative color blocks.
- **Don't** rewrite work-experience copy — companies, roles, periods, and descriptions mirror LinkedIn and are frozen.
- **Don't** put resting shadows on sections, rules, or content stacks.
- **Don't** use monospace anywhere except employment period stamps.
- **Don't** invent testimonials, metrics, case-study cards, or sections beyond the resume scope.
