# Phase 1: Foundation — Context

**Gathered:** 2026-05-20
**Status:** Ready for planning

<domain>
## Phase Boundary

HTML skeleton with editorial typography, single-column centered layout, and CSS custom property design tokens. The page has a solid semantic HTML structure with all section placeholders (header, nav, bio, work, writing, stack, footer), Google Fonts loaded with proper preconnect hints, responsive single-column container, and CSS custom properties defining the entire design token system for consistent theming.

</domain>

<decisions>
## Implementation Decisions

### Font Pairing
- **D-01:** Display font: Playfair Display (Google Fonts, weights 600-700 for name, 400 for other display text)
- **D-02:** Body font: Libre Baskerville (Google Fonts, weight 400 for body text, italic 400 for emphasis)
- **D-03:** Fallback stacks: `Georgia, serif` for display; `Georgia, "Times New Roman", serif` for body
- **D-04:** Font loading via Google Fonts CDN with `display=swap`, preconnect to both `fonts.googleapis.com` and `fonts.gstatic.com`
- **D-05:** `size-adjust` fallback override not needed initially — `display=swap` prevents layout shift for a portfolio page

### Accent Color
- **D-06:** Muted terracotta `#C16E54` — warm, editorial tone. More distinctive than sage green against the warm off-white background.
- **D-07:** Accent used for: link hover states, subtle decorative elements. NOT used for backgrounds or large areas.

### CSS Architecture
- **D-08:** Single `<style>` block in `<head>` with SMACSS-inspired layered organization:
  1. CSS Custom Properties (`:root` + `[data-theme="dark"]`)
  2. Reset / Base
  3. Typography (font stacks, heading scale, justified text)
  4. Layout (single-column container, section spacing)
  5. Components (header, nav, bio, dividers, projects, pills, footer)
  6. Dark Theme overrides
  7. Print styles
  8. Responsive media queries
- **D-09:** All design tokens as CSS custom properties on `:root` — colors, fonts, spacing, max-width. Everything downstream references variables only.

### Existing Next.js Project
- **D-10:** Create new `index.html` at project root — the single-file portfolio. Existing Next.js project (app/, components/, styles/, etc.) remains untouched during Phase 1. Cleanup is out of scope.

### Google Fonts Loading
- **D-11:** `<link rel="preconnect" href="https://fonts.googleapis.com">` + `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`
- **D-12:** CSS `@import` avoided — use `<link>` tags in `<head>` for both font families
- **D-13:** `font-display: swap` in all `@font-face` / Google Fonts CSS

### Dark Mode FOUC Prevention
- **D-14:** Inline `<script>` in `<head>` before any CSS — reads `localStorage('theme')` and `prefers-color-scheme`, sets `data-theme` attribute on `<html>` immediately
- **D-15:** This is the only script that runs before page render. All other JS (toggle listener, animations) goes at end of `<body>`.

### the agent's Discretion
- Exact line-height values for typography scale
- Exact spacing values for vertical rhythm
- Container max-width (680-720px per spec — exact value within range)
- Mobile breakpoint values
- CSS reset/library choice (normalize or minimal reset)

</decisions>

<canonical_refs>
## Canonical References

### Spec
- `portfolio-spec.md` — Complete design spec, copy, component specs, section ordering, edge cases
- `portfolio-spec.md` §110-150 — Design direction (color palette, typography, layout)
- `portfolio-spec.md` §233-240 — Technical requirements (single HTML file, CSS custom properties, dark mode)

### Requirements
- `.planning/REQUIREMENTS.md` — LAYOUT-01 (single-column layout, max-width, spacing)

### Research
- `.planning/research/SUMMARY.md` §20-28 — Stack recommendations (Playfair Display + Libre Baskerville confirmed)
- `.planning/research/SUMMARY.md` §58-70 — CSS architecture (SMACSS layers)
- `.planning/research/ARCHITECTURE.md` — Complete system architecture
- `.planning/research/PITFALLS.md` — Dark mode FOUC, Google Fonts performance, over-minimalism

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `public/Batman.jpeg` — Existing image in public/ directory (verify if usable as avatar or replace)
- `public/images/` — Any existing images for social icons or avatar

### Established Patterns
- Existing project is Next.js with TailwindCSS — completely different approach from single-file HTML. No patterns to carry forward.

### Integration Points
- The new `index.html` is standalone — no integration with existing Next.js app
- Existing app/, components/, styles/ directories remain untouched
</code_context>

<specifics>
## Specific Ideas

- Editorial minimalism aesthetic — warm, confident, human tone
- Traffic-light dot dividers (red #E5534B, yellow #E9A028, green #57AB5A) planned for Phase 3 but HTML structure for them goes in Phase 1
- "Open to PM roles" status dot in footer
- Avatar: initials "NS" fallback in styled circle (no actual image for now)

</specifics>

<deferred>
## Deferred Ideas

- Cleanup of existing Next.js project files — separate cleanup phase or manual
- Avatar image creation — needs user to provide or generate

</deferred>

---

*Phase: 01-foundation*
*Context gathered: 2026-05-20*
