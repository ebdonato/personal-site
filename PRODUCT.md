# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Mixed audience visiting a personal professional profile. No single primary visitor type; the site must serve all three equally:

- Hiring managers and recruiters evaluating Eduardo for full-time software engineering roles.
- Potential freelance or contract clients looking for someone to build software.
- Peers and professional network (fellow engineers, colleagues) building familiarity and connection.

## Product Purpose

A single-page personal portfolio / professional profile for Eduardo Donato. It presents who he is, what he does, his experience, and how to reach him. Success means any of the three visitor types leaves knowing his background and can contact him.

## Positioning

No editorial claim. The site presents verifiable facts — role, experience, skills, credentials — without marketing framing or invented differentiation. The facts themselves (EE background, Go and Planning Engineering specialization, full-stack range, real work history at Dock and Eletromarquez) carry the weight.

## Operating Context

- Bilingual: Portuguese and English, selected via the `?lang=` URL parameter and browser language detection. Both languages are first-class.
- Dark / light mode with `prefers-color-scheme` detection and manual toggle.
- Canonical domain: `donato.vip` (deployed via GitHub Pages, `public/CNAME`).
- Single-page layout: one scrollable view with header, contact links, skills, experience, and footer.

## Capabilities and Constraints

- Resume-only scope: the site is a professional profile. No project showcases, blog, case studies, or other sections.
- Bilingual PT/EN parity is mandatory; every visible string must exist in both locales.
- Dark mode and light mode must both be supported.
- Profile photo `public/eu.png` doubles as the favicon.
- Contact links: GitHub (`github.com/ebdonato`), LinkedIn (`linkedin.com/in/ebdonato`), contact card (`navto.me/ebdonato`).
- Stack (from codebase): React 19, TypeScript 5.9, Tailwind CSS v4, Vite 7, Lucide React icons.
- ESLint and `tsc -b` are the only quality gates; no tests or CI.

## Brand Commitments

- Name styled as "Eduardo DONATO" (all-caps surname) in the heading.
- Profile photo `public/eu.png` is the brand/identity image.
- Domain `donato.vip` is the canonical URL.
- Bilingual PT/EN parity is a brand commitment.

The footer attribution "Built with React & Tailwind by Gemini" is present in the code but is **not** a brand commitment; future work may change or remove it.

## Evidence on Hand

- Real work history: Dock (Software Engineer, Nov 2021 — present, financial backoffice products) and Eletromarquez (Development Analyst, Apr 2020 — Nov 2021, ERP development).
- Education: Electrical Engineer by training, specialization in Go and Planning Engineering.
- Skills: Go, TypeScript, Node.js, React, Vue.js, Python, PostgreSQL, Supabase, AWS, GraphQL, Power BI, Software Engineering.
- Location: Cachoeiro de Itapemirim, ES, Brazil.
- Profile photo asset at `public/eu.png`.
- Absence: no testimonials, case studies, press mentions, or quantified metrics are available. Future work must not fabricate any.

## Product Principles

1. Facts over claims — present only verifiable experience and skills. Never invent testimonials, metrics, or endorsements.
2. Equal service to every visitor type — recruiters find experience, clients find capabilities, peers find the stack, all in one page.
3. Language parity — PT and EN are equal; neither is a translation afterthought.
4. Scope discipline — the site is a professional profile, not a platform. Resist adding sections that dilute that.
