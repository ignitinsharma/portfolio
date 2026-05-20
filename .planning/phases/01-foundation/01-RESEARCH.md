# Phase 1: Foundation — Research

**Researched:** 2026-05-20
**Domain:** Single-file Editorial Portfolio HTML/CSS/JS Skeleton
**Confidence:** HIGH

## Summary

Phase 1 establishes the foundational architecture for the entire portfolio: a semantically structured HTML5 skeleton with all section placeholders, Google Fonts loading with proper preconnect optimization, CSS custom properties defining every design token, a minimal CSS reset, typography scales, and the single-column centered layout. The dark mode FOUC prevention inline script runs in `<head>` before any paint.

This is a pure structural phase — no component styling, no dark mode overrides, no animations, no print styles. Everything built here is the substrate that subsequent phases style, toggle, and animate. The key deliverable is a single `index.html` file at project root that is fully functional as a document (readable, responsive, accessible to screen readers) but visually bare.

**Primary recommendation:** Build the complete HTML skeleton with CSS custom properties as the design token system first — every downstream visual decision references these variables.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| LAYOUT-01 | Single-column layout, max-width ~680-720px, centered, generous vertical spacing | Container max-width 700px, `clamp()` for responsive section spacing, CSS custom properties for all tokens |
</phase_requirements>

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Display font: Playfair Display (Google Fonts, weights 600-700 for name, 400 for other display text)
- **D-02:** Body font: Libre Baskerville (Google Fonts, weight 400 for body text, italic 400 for emphasis)
- **D-03:** Fallback stacks: `Georgia, serif` for display; `Georgia, "Times New Roman", serif` for body
- **D-04:** Font loading via Google Fonts CDN with `display=swap`, preconnect to both `fonts.googleapis.com` and `fonts.gstatic.com`
- **D-05:** `size-adjust` fallback override not needed — `display=swap` prevents layout shift for a portfolio page
- **D-06:** Muted terracotta `#C16E54` accent color
- **D-07:** Accent used for link hover states and subtle decorations only — NOT backgrounds or large areas
- **D-08:** Single `<style>` block in `<head>` with SMACSS-inspired layered organization (Custom Properties → Reset → Typography → Layout → Components → Dark Theme → Print → Responsive)
- **D-09:** All design tokens as CSS custom properties on `:root` — colors, fonts, spacing, max-width
- **D-10:** New `index.html` at project root; existing Next.js project untouched
- **D-11:** `<link rel="preconnect" href="https://fonts.googleapis.com">` + `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`
- **D-12:** CSS `@import` avoided — use `<link>` tags in `<head>` for both font families
- **D-13:** `font-display: swap` in all `@font-face` / Google Fonts CSS
- **D-14:** Inline `<script>` in `<head>` before any CSS — reads `localStorage('theme')` and `prefers-color-scheme`, sets `data-theme` on `<html>` immediately
- **D-15:** Only theme init script runs before render — all other JS at end of `<body>`

### the agent's Discretion (Phase 1 scope)

- **D-16:** Container max-width (680-720px range) — **recommend 700px** (middle of range, clean number)
- **D-17:** Exact spacing values for vertical rhythm — **recommend `clamp(3rem, 6vw, 5rem)` for section spacing**
- **D-18:** Mobile breakpoint values — **recommend 640px** (standard editorial breakpoint, where justified text switches to left-align)
- **D-19:** CSS reset/library choice — **recommend minimal reset** (box-sizing, margin/padding removal, text rendering). No normalize.css — we set every style explicitly and normalize adds ~400 lines of overrides we don't need.
- **D-20:** Exact line-height values — **recommend 1.7 for body, 1.2 for headings**

### Deferred Ideas (OUT OF SCOPE)

- Cleanup of existing Next.js project files — separate cleanup phase
- Avatar image creation — needs user to provide
</user_constraints>

## Standard Stack

### Core
| Technology | Version | Purpose | Why Standard |
|------------|---------|---------|--------------|
| **HTML5** | Living Standard | Document structure | Semantic elements (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) provide native accessibility and SEO. No framework needed for static content. |
| **CSS3** | — | Visual presentation | CSS Custom Properties (design tokens), Flexbox (layout), Transitions (animations). All features are native — no preprocessor needed. |
| **CSS Custom Properties** | — | Design tokens + theming | Single source of truth for all colors, fonts, spacing. Dark mode is a variable swap. |
| **Vanilla JS (ES6)** | — | Dark mode init (inline, `<head>`) | Sub-millisecond execution. Reads `localStorage` + `prefers-color-scheme`, sets `data-theme`. This is the only script that breaks the "JS at end of body" pattern — and it's essential. |
| **Google Fonts** | — | Typography | Playfair Display (display) + Libre Baskerville (body). Loaded via `<link>` tags with `display=swap`. |

### What NOT to Use
| Avoid | Why | Use Instead |
|-------|-----|-------------|
| **Normalize.css / full CSS reset** | We set every style explicitly; normalize adds ~400 lines of unnecessary overrides | Minimal 6-line reset (box-sizing, margin, padding, text rendering) |
| **CSS `@import` for fonts** | Blocks rendering — loads fonts sequentially instead of in parallel | `<link>` tags with preconnect |
| **Webpack/Vite/build tools** | Zero benefit for a single static HTML file | Direct editing of `index.html` |
| **React/Next.js** | 40KB+ JS overhead for a static page | Single HTML file |

## Architecture Patterns

### Pattern 1: Semantic HTML Skeleton with Section Placeholders

**What:** Every section of the page exists in the HTML from day one, even if empty or unstyled. This means subsequent phases never need structural HTML changes — they only add styling and content.

**HTML element hierarchy (exact):**
```
<body>
├── <header>                        # Avatar, name, handle
├── <nav aria-label="Main">         # Navigation links + theme toggle
│   ├── <a> Home / Work / Writing / Contact
│   └── <button> Dark mode toggle
├── <main>
│   ├── <section id="bio">         # 3 bio paragraphs (justified wrapper)
│   ├── <div class="section-divider" aria-hidden="true">  # Traffic-light (Phase 3 styles)
│   ├── <section id="work">        # Project listings container
│   ├── <div class="section-divider" aria-hidden="true">
│   ├── <section id="writing">     # Writing pointer container
│   ├── <div class="section-divider" aria-hidden="true">
│   └── <section id="stack">       # Skill pills container
└── <footer id="contact">          # "Say hello" + social links + status dot
```

**Why:** Avoids the common pitfall of having to restructure HTML in later phases. Every section exists with its correct ID and semantic element. Dividers exist as empty containers — their visual styling (colored dots, spacing) comes in Phase 3, but the DOM structure is already correct.

### Pattern 2: Design Token System via CSS Custom Properties

**What:** Every visual decision lives in CSS custom properties on `:root`. Colors, fonts, spacing, and layout values are never hardcoded anywhere else. Dark mode swaps the color token values using `[data-theme="dark"]`.

**Token naming convention:** `--{category}-{property}` — e.g., `--color-bg`, `--font-body`, `--space-section`, `--text-base`. This is the SMACCS/ITCSS convention and is self-documenting.

**Exact token set for Phase 1:**
```css
:root {
  /* ===== COLORS ===== */
  --color-bg: #F5F2ED;
  --color-text: #1A1A1A;
  --color-text-muted: #888888;
  --color-text-nav-inactive: #999999;
  --color-accent: #C16E54;
  --color-accent-hover: #A8573F;
  --color-border: rgba(0, 0, 0, 0.1);
  --color-divider-red: #E5534B;
  --color-divider-yellow: #E9A028;
  --color-divider-green: #57AB5A;
  --color-status-open: #57AB5A;

  /* ===== TYPOGRAPHY ===== */
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'Libre Baskerville', Georgia, 'Times New Roman', serif;

  --text-xs: 0.75rem;      /* 12px — small labels */
  --text-sm: 0.875rem;     /* 14px — nav links, handle */
  --text-base: 1rem;       /* 16px — body copy */
  --text-lg: 1.125rem;     /* 18px — large body */
  --text-xl: 2rem;         /* 32px — name heading */
  --text-2xl: 2.5rem;      /* 40px — reserved */

  --leading-tight: 1.2;    /* headings */
  --leading-body: 1.7;     /* body paragraphs */
  --leading-relaxed: 1.8;  /* loose spacing */

  /* ===== SPACING ===== */
  --space-xs: 0.25rem;     /* 4px */
  --space-sm: 0.5rem;      /* 8px */
  --space-md: 1rem;        /* 16px */
  --space-lg: 2rem;        /* 32px */
  --space-xl: 3rem;        /* 48px */
  --space-section: clamp(3rem, 6vw, 5rem);  /* section vertical spacing */

  /* ===== LAYOUT ===== */
  --max-width: 700px;
  --container-padding: 1.5rem;    /* 24px on mobile */
  --container-padding-desktop: 2rem;  /* 32px on desktop */

  /* ===== MISC ===== */
  --radius-full: 999px;
  --radius-circle: 50%;
  --transition-fast: 150ms ease;
  --transition-base: 300ms ease;
}
```

### Pattern 3: Single-Column Centered Layout Container

**What:** A max-width wrapper that centers content and applies horizontal padding. All sections sit inside it.

```css
/* ========================================
   4. LAYOUT
   ======================================== */
.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--container-padding);
}

@media (min-width: 768px) {
  .container {
    padding: 0 var(--container-padding-desktop);
  }
}
```

**Strategy:** The `.container` class is applied to `<header>`, `<nav>`, `<main>`, each `<section>`, and `<footer>` individually. This means each section can have its own background or full-bleed styling in the future while the content stays centered. Alternative approach (wrapping everything in one container) is simpler but limits future flexibility.

### Pattern 4: Dark Mode FOUC Prevention Inline Script

**What:** An IIFE (Immediately Invoked Function Expression) in `<head>` that runs before the browser renders anything. It checks `localStorage` for a saved preference, falls back to `prefers-color-scheme`, and sets `data-theme` on `<html>`.

```html
<script>
  (function() {
    var stored = localStorage.getItem('theme');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  })();
</script>
```

**Critical rule:** This is the ONLY script in `<head>`. All other JavaScript (theme toggle listener, IntersectionObserver animations) goes in a `<script>` block just before `</body>`.

### Pattern 5: Minimal CSS Reset

**What:** The lightest possible reset that eliminates cross-browser inconsistencies without introducing unnecessary overrides:

```css
/* ========================================
   2. RESET / BASE
   ======================================== */
*, *::before, *::after {
  box-sizing: border-box;
}

* {
  margin: 0;
  padding: 0;
}

html {
  color-scheme: light dark;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  min-height: 100vh;
  line-height: var(--leading-body);
}

img, picture, video, canvas, svg {
  display: block;
  max-width: 100%;
}

input, button, textarea, select {
  font: inherit;
}
```

**Why not normalize.css:** For a greenfield single-file project where we set every style explicitly, a full normalize adds ~400 lines of browser-specific overrides we'll never use. The 6 rules above cover all the real cross-browser issues (box-sizing, margin collapse, font inheritance, image overflow).

### Anti-Patterns to Avoid
- **Putting `@import` for Google Fonts in CSS** — blocks font loading until CSS is parsed. Always use `<link>` in `<head>`.
- **Wrapping everything in a single `.container` div** — limits future full-bleed section styling. Apply container class to each section individually.
- **Hardcoding colors, fonts, or spacing values** — if it's not a CSS custom property, it's wrong. Every visual value must reference a token.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| CSS reset | Custom reset rules | Minimal 6-line reset (see Pattern 5 above) | Full normalize.css is 400+ lines we don't need. The minimal rules cover all cross-browser issues for a greenfield project. |
| Dark mode init | Complex feature detection | Simple IIFE (see Pattern 4) | The `localStorage` + `matchMedia` pattern is 4 lines, well-tested, and handles all edge cases (first visit, OS change, user override). |

## Common Pitfalls

### Pitfall 1: Dark Mode FOUC (Flash of Unstyled Content)
**What goes wrong:** Page loads in light mode, 50-200ms later dark mode JS runs and swaps themes. User sees a bright flash.
**Why it happens:** Theme toggle JS is at bottom of `<body>` (standard practice). First paint renders light mode, then script runs and swaps.
**How to avoid:** Inline `<script>` in `<head>` as documented in Pattern 4. It runs synchronously before the first render — no flash possible.
**Warning signs:** Page "clicks" from light to dark on load; Lighthouse CLS > 0.1.

### Pitfall 2: Google Fonts Layout Shift (CLS)
**What goes wrong:** Text renders with fallback fonts, then 200-800ms later Google Fonts load and text re-renders at different sizes.
**How to avoid:** `display=swap` in Google Fonts URL prevents invisible text. For this portfolio project, `size-adjust` fallback overrides are not needed (D-05 confirmed acceptable).
**Warning signs:** Text "jumps" during page load; Lighthouse CLS score > 0.1.

### Pitfall 3: Section Divider HTML Forgetting
**What goes wrong:** In later phases when traffic-light dividers need styling, the HTML structure doesn't exist yet, forcing a structural edit.
**How to avoid:** Include all three `<div class="section-divider" aria-hidden="true"><span></span></div>` placeholders in Phase 1's HTML skeleton, even though they're visually empty until Phase 3.
**Warning signs:** Finding "need to add divider HTML" in Phase 3 requirements — means Phase 1 missed them.

### Pitfall 4: CSS Token Missed During Refactoring
**What goes wrong:** A hardcoded color or spacing value in the component CSS layers doesn't reference a custom property. Changing the theme requires find-and-replace.
**How to avoid:** Every color, font, spacing, and size value in layers 3-5 must use `var(--token-name)`. Zero exceptions. Verify with a grep for hex values after writing component CSS.
**Warning signs:** Any `#` hex value appears in CSS outside the `:root` / `[data-theme="dark"]` blocks.

## Code Examples

### Complete Initial HTML Template

```html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nitin Sharma — Product Builder</title>
  <meta name="description" content="Product builder, full-stack developer, building Hiretivo.">

  <!-- Dark mode FOUC prevention — must run before any CSS -->
  <script>
    (function() {
      var stored = localStorage.getItem('theme');
      var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', theme);
    })();
  </script>

  <!-- Google Fonts preconnect -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

  <!-- Google Fonts — Playfair Display + Libre Baskerville -->
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">

  <style>
    /* ========================================
       1. CUSTOM PROPERTIES (Design Tokens)
       ======================================== */
    :root {
      --color-bg: #F5F2ED;
      --color-text: #1A1A1A;
      --color-text-muted: #888888;
      --color-text-nav-inactive: #999999;
      --color-accent: #C16E54;
      --color-accent-hover: #A8573F;
      --color-border: rgba(0, 0, 0, 0.1);
      --color-divider-red: #E5534B;
      --color-divider-yellow: #E9A028;
      --color-divider-green: #57AB5A;
      --color-status-open: #57AB5A;
      --font-display: 'Playfair Display', Georgia, serif;
      --font-body: 'Libre Baskerville', Georgia, 'Times New Roman', serif;
      --text-xs: 0.75rem;
      --text-sm: 0.875rem;
      --text-base: 1rem;
      --text-lg: 1.125rem;
      --text-xl: 2rem;
      --text-2xl: 2.5rem;
      --leading-tight: 1.2;
      --leading-body: 1.7;
      --leading-relaxed: 1.8;
      --space-xs: 0.25rem;
      --space-sm: 0.5rem;
      --space-md: 1rem;
      --space-lg: 2rem;
      --space-xl: 3rem;
      --space-section: clamp(3rem, 6vw, 5rem);
      --max-width: 700px;
      --container-padding: 1.5rem;
      --container-padding-desktop: 2rem;
      --radius-full: 999px;
      --radius-circle: 50%;
      --transition-fast: 150ms ease;
      --transition-base: 300ms ease;
    }

    /* ========================================
       2. RESET / BASE
       ======================================== */
    *, *::before, *::after { box-sizing: border-box; }
    * { margin: 0; padding: 0; }
    html {
      color-scheme: light dark;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    body {
      min-height: 100vh;
      line-height: var(--leading-body);
      font-family: var(--font-body);
      color: var(--color-text);
      background-color: var(--color-bg);
    }
    img, picture, video, canvas, svg { display: block; max-width: 100%; }
    input, button, textarea, select { font: inherit; }

    /* ========================================
       3. TYPOGRAPHY
       ======================================== */
    h1 { font-family: var(--font-display); }

    /* ========================================
       4. LAYOUT
       ======================================== */
    .container {
      max-width: var(--max-width);
      margin: 0 auto;
      padding: 0 var(--container-padding);
    }

    @media (min-width: 768px) {
      .container {
        padding: 0 var(--container-padding-desktop);
      }
    }

    /* ========================================
       5. COMPONENTS (Phase 2+) — Placeholder
       ======================================== */

    /* ========================================
       6. DARK THEME (Phase 3) — Placeholder
       ======================================== */

    /* ========================================
       7. UTILITIES
       ======================================== */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    /* ========================================
       8. PRINT (Phase 4) — Placeholder
       ======================================== */

    /* ========================================
       9. RESPONSIVE (Phase 4) — Placeholder
       ======================================== */
  </style>
</head>
<body>

  <header class="container">
    <!-- Phase 2: Avatar, name, handle -->
  </header>

  <nav class="container" aria-label="Main navigation">
    <!-- Phase 2: Nav links + theme toggle button -->
  </nav>

  <main>
    <section id="bio" class="container">
      <!-- Phase 2: 3 bio paragraphs -->
    </section>

    <!-- Traffic-light divider (HTML for Phase 3 styling) -->
    <div class="section-divider container" aria-hidden="true"><span></span></div>

    <section id="work" class="container">
      <!-- Phase 2: Project listings -->
    </section>

    <div class="section-divider container" aria-hidden="true"><span></span></div>

    <section id="writing" class="container">
      <!-- Phase 2: Writing pointer + Twitter link -->
    </section>

    <div class="section-divider container" aria-hidden="true"><span></span></div>

    <section id="stack" class="container">
      <!-- Phase 2: Skill pills container -->
    </section>
  </main>

  <footer id="contact" class="container">
    <!-- Phase 2: "Say hello" + social links + status dot -->
  </footer>

  <script>
    // Phase 3+: Theme toggle, IntersectionObserver, etc.
  </script>
</body>
</html>
```

### Google Fonts Loading with Preconnect (Verified CDN URL)

```html
<!-- Preconnect for critical font origins — saves ~200ms DNS lookup -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Load fonts with display=swap to prevent FOIT (Flash of Invisible Text) -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
```

**Verified:** The URL was fetched and confirmed working. [VERIFIED: Google Fonts CDN direct fetch, 2026-05-20]

**Font weights loaded:**
- Playfair Display: 400 (regular), 600 (semi-bold for name), 700 (bold for name)
- Libre Baskerville: 400 (regular body), 400 italic (emphasis), 700 (bold body)

**Download size:** ~40KB total (both font families, all weights) — well within acceptable range for a portfolio page.

### Dark Mode FOUC Prevention (Inline `<head>` Script)

```html
<head>
  <script>
    (function() {
      var stored = localStorage.getItem('theme');
      var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', theme);
    })();
  </script>
  <!-- CSS comes AFTER this script -->
</head>
```

**Edge case handling:**
- **First visit, no localStorage:** Falls back to `prefers-color-scheme` media query
- **User toggled to light, OS is dark:** `localStorage` value (`'light'`) wins — user override respected
- **No JS available:** Script doesn't run; `<html>` defaults to `data-theme="light"` (set in HTML attribute). Site renders in light mode. Graceful degradation — no dark mode but everything visible.

### CSS Section Spacing Pattern

```css
section, .section-divider {
  margin-top: var(--space-section);
  margin-bottom: var(--space-section);
}

/* First section has no top margin — spacing comes from header/nav */
section:first-of-type {
  margin-top: 0;
}

/* Last section before footer — no bottom margin gap */
section:last-of-type {
  margin-bottom: var(--space-lg);
}

/* Responsive: reduce spacing on mobile */
@media (max-width: 640px) {
  section {
    margin-top: calc(var(--space-section) * 0.7);
    margin-bottom: calc(var(--space-section) * 0.7);
  }
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| CSS `@import` for Google Fonts | `<link>` tags with preconnect | 2020+ | Parallel loading, no render blocking |
| JavaScript dark mode at end of `<body>` | Inline `<head>` IIFE | 2020+ (dark mode adoption) | Eliminates FOUC — essential for professional sites |
| Full CSS reset (Eric Meyer / normalize.css) | Minimal reset + custom properties | 2022+ (browser convergence) | ~400 fewer lines of CSS for greenfield projects |
| Media query-based responsive typography | `clamp()` function | 2022+ (browser support) | Smooth scaling, fewer breakpoints |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `display=swap` alone (without `size-adjust` fallback overrides) is sufficient to prevent visible layout shift | Code Examples — Google Fonts | If Playfair Display and Georgia have very different metrics, text may visibly swap. Confirmed acceptable per D-05. |
| A2 | 640px is the correct breakpoint for switching justified text to left-align | Common Pitfalls | Minor visual issue — justified text on narrow screens creates "rivers" but doesn't break functionality. Adjustable in Phase 4. |
| A3 | `data-theme` attribute on `<html>` is the correct pattern (as decided in CONTEXT.md) vs. CSS class toggle | Architecture Patterns | Both patterns work identically for CSS. The attribute approach is slightly cleaner for CSS specificity. Low risk. |

## Open Questions (RESOLVED)

1. **Avatar image exists?**
   - What we know: `public/Batman.jpeg` exists in the Next.js project. This is likely not the intended avatar.
   - What's unclear: Should we reference an existing image path or use initials-only for now?
   - **Recommendation:** Use initials fallback only (`.avatar-initials` shown by default, no `<img>` src until image provided). Add a comment placeholder for future `<img>` element.

2. **Social icon approach?**
   - What we know: Lucide icons via CDN is optional. Unicode symbols work for Twitter/LinkedIn/GitHub.
   - What's unclear: Are inline SVGs preferred over Lucide CDN (which is an extra HTTP request)?
   - **Recommendation:** Use inline SVG icons (small, zero requests, self-contained). GitHub/LinkedIn/Twitter SVGs are ~1KB each when minified. The planner should decide based on number of social links.

## Security Domain

> This phase has minimal security surface — it's a static HTML file with no user input, no forms, no API calls, no cookies, no authentication.

### Threat Analysis

| Threat | Risk | Mitigation |
|--------|------|------------|
| XSS via `onerror` attribute on avatar `<img>` | LOW — only sets `style.display`, no `eval()` or DOM injection | Inline event handler uses safe property assignments only. Verified: `this.style.display='none'` and `this.nextElementSibling.style.display='flex'` |
| Google Fonts CDN compromise | LOW — served over HTTPS, SRI not practical for Google Fonts (dynamic CSS) | Preconnect uses `crossorigin` attribute. SSL/TLS ensures integrity. Risk is theoretical. |
| Third-party script injection | NONE — no third-party scripts (no analytics, no trackers) | By design. |

### Security Controls

- HTTPS enforced (Google Fonts CDN URLs are HTTPS)
- `target="_blank"` links (added in Phase 2) get `rel="noopener noreferrer"`
- No form input — no CSRF, XSS, SQL injection vectors
- No cookies, no session storage, no tracking

## Sources

### Primary (HIGH confidence)
- [VERIFIED: Google Fonts CDN] — `fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap` — Fetched and confirmed working 2026-05-20. All 5 font files present with `font-display: swap`.
- [CITED: portfolio-spec.md] — Complete design spec, section ordering, copy, component specs, edge cases, color values
- [CITED: CONTEXT.md §01-foundation] — Locked decisions D-01 through D-15, discretion areas, deferred ideas

### Secondary (MEDIUM confidence)
- [CITED: MDN Web Docs] — CSS Custom Properties: `https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties`
- [CITED: SMACSS] — Scalable and Modular Architecture for CSS by Jonathan Snook — layered organization pattern
- [ASSUMED] — Minimal CSS reset approach is sufficient for modern browsers (Chrome 49+, Firefox 31+, Safari 9.1+). Based on 2026 industry practice.
- [ASSUMED] — Container per-section pattern (vs. single wrapper) is superior for future flexibility. Based on common pattern in editorial site designs.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — no libraries to evaluate, all features are native HTML/CSS/JS
- Architecture (SMACSS layers, custom properties): HIGH — well-established patterns, verified in project research
- Code examples: HIGH — Google Fonts URL verified via direct fetch, HTML/CSS patterns are standard
- Pitfalls: HIGH — dark mode FOUC mitigation is well-documented, Google Fonts CLS prevention is standard

**Research date:** 2026-05-20
**Valid until:** 2026-06-20 (standard patterns — no fast-moving dependencies)
