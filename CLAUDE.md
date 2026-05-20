<!-- GSD:project-start source:PROJECT.md -->
## Project

**Portfolio — Nitin Sharma**

An editorial, personality-first personal portfolio for Nitin Sharma — a full-stack developer turned product thinker, currently building Hiretivo and transitioning into Technical PM / AI PM roles. The site leads with who he is, positioning the work as supporting evidence, not the headline.

**Core Value:** Communicate in 10 seconds that this person builds things, thinks about products deeply, and is transitioning from dev to PM with founder credibility backing it up.

### Constraints

- **Framework**: Single HTML file (React JSX acceptable, HTML preferred for portability)
- **Dependencies**: None beyond Google Fonts + optional Lucide icons for social icons
- **Performance**: Lightweight — no heavy JS or animation libraries
- **Accessibility**: Proper semantic HTML, alt text, ARIA labels
- **Dark mode**: CSS class toggle on `<html>`, JS saves preference to localStorage
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack
### Core Technologies
| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| **HTML5** | Living Standard | Document structure | Semantic elements (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) provide native accessibility and SEO. No framework needed for static content. |
| **CSS3** | — | Visual presentation | CSS Custom Properties (design tokens), Flexbox (layout), Transitions (animations). All features are native — no preprocessor needed. |
| **CSS Custom Properties** | — | Design tokens + theming | Single source of truth for all colors, fonts, spacing. Dark mode is a variable swap. `clamp()` for responsive typography without media queries. |
| **Vanilla JS (ES6)** | — | Interactivity | Dark mode toggle, localStorage persistence, IntersectionObserver for fade-in. <50 lines total. No framework, no dependencies. |
| **Google Fonts** | — | Typography | Serif display font (Playfair Display) + editorial body font (Libre Baskerville or DM Sans). Loaded via `<link>` with `display=swap`. |
### Supporting Libraries
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **Lucide Icons** (via CDN) | Latest | Social media icons (GitHub, Twitter, LinkedIn) | Optional — if SVG icons are preferred over Unicode characters. Inline SVG or Unicode is lighter for a single file. |
| **Formspree** (form endpoint) | — | Contact form handler | If a contact form replaces the mailto link. No backend needed — Formspree posts form data as email. |
### What NOT to Use
| Avoid | Why | Use Instead |
|-------|-----|-------------|
| **React / Next.js** | 40KB+ JS overhead for a static page. Build step required. | Single HTML file |
| **Tailwind CSS** | Requires build pipeline, purging, configuration. Adds complexity with zero benefit for a single-file site. | Plain CSS with custom properties |
| **CSS preprocessors** (Sass, Less) | Require build step. CSS Custom Properties + nested CSS (native in 2026) handle everything preprocessors did. | Native CSS (postCSS only if autoprefixing needed) |
| **Animation libraries** (GSAP, Framer Motion) | 10-100KB for 3 fade-in animations | Native CSS transitions + IntersectionObserver |
| **Bootstrap** | 30KB of CSS you won't override. Makes everything look like Bootstrap. | Custom CSS, ~5KB total |
| **jQuery** | 30KB for `querySelector` and `addEventListener` | Vanilla JS |
| **Font Awesome** | Icon font with 30KB+ CSS/JS overhead. Accessibility issues with icon fonts. | Inline SVG icons or Lucide (tree-shaken per icon) |
| **Build tools** (Webpack, Vite, Gulp) | Zero benefit for a single static HTML file | Direct editing |
## Alternatives Considered
| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Single HTML file | **11ty (Eleventy)** | When content exceeds 500 lines or blog functionality is needed |
| Single HTML file | **Astro** | When you want .astro components + Markdown but still ship zero JS |
| Plain CSS | **Tailwind CSS v4** | If the site grows to 5+ pages with complex components |
| Inline SVG icons | **Lucide via CDN** | If you need 8+ icons and don't want to inline them |
| Vanilla JS | **Alpine.js** | If you need reactive data binding (modals, tabs, etc.) |
## Version Compatibility
| Technology | Compatibility Notes |
|-----------|---------------------|
| CSS Custom Properties | Supported in all modern browsers (Chrome 49+, Firefox 31+, Safari 9.1+). No IE11 support (acceptable in 2026). |
| `clamp()` | Supported in all modern browsers (Chrome 79+, Firefox 75+, Safari 13.1+). |
| IntersectionObserver | Supported in all modern browsers (Chrome 51+, Firefox 55+, Safari 12.1+). |
| `prefers-color-scheme` | Supported in all modern browsers (Chrome 76+, Firefox 67+, Safari 12.1+). |
| `@media print` | Supported everywhere. Print stylesheets are a stable, ancient feature. |
## Sources
- **MDN Web Docs** — CSS Custom Properties compatibility: https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties (HIGH confidence)
- **Can I Use** — CSS `clamp()`: https://caniuse.com/css-math-functions (HIGH confidence)
- **Can I Use** — IntersectionObserver: https://caniuse.com/intersectionobserver (HIGH confidence)
- **Google Fonts** — Playfair Display + Libre Baskerville pairing: https://fonts.google.com/ (HIGH confidence)
- **Formspree** — Form backend service: https://formspree.io/ (MEDIUM confidence — well-known service, no direct verification needed)
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, or `.github/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
