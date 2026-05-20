# Portfolio — Nitin Sharma

## What This Is

An editorial, personality-first personal portfolio for Nitin Sharma — a full-stack developer turned product thinker, currently building Hiretivo and transitioning into Technical PM / AI PM roles. The site leads with who he is, positioning the work as supporting evidence, not the headline.

## Core Value

Communicate in 10 seconds that this person builds things, thinks about products deeply, and is transitioning from dev to PM with founder credibility backing it up.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] **LAYOUT-01**: Single-column layout, max-width ~680-720px, centered, with generous vertical spacing
- [ ] **LAYOUT-02**: Header with avatar (circular, top-left), name, handle in italic
- [ ] **LAYOUT-03**: Navigation with Home / Work / Writing / Contact links and dark mode toggle
- [ ] **BIO-01**: Three justified bio paragraphs with italic emphasis on product/company names
- [ ] **WORK-01**: WORK section with Hiretivo (primary), ABlespace (current), Advisions Research (past) listings
- [ ] **WORK-02**: Project list items with icon/emoji, bold name, muted separator, description, optional tag pill
- [ ] **WORK-03**: Hiretivo row is static (no link — pre-launch), other rows clickable if linked
- [ ] **WRITING-01**: WRITING section with build-in-public description and Twitter link
- [ ] **SKILL-01**: STACK section with grouped pill/tag layout — Frontend, Backend, AI/Product Tools, Dev Tools, PM Frameworks
- [ ] **SKILL-02**: Pill style: full border-radius, 1px muted border, transparent/subtle bg, no colored backgrounds
- [ ] **DIVIDER-01**: Two traffic-light dot dividers (red #E5534B, yellow #E9A028, green #57AB5A) separating bio/work, work/writing, writing/stack
- [ ] **FOOTER-01**: Footer with "Say hello" mailto, social links (Twitter, LinkedIn, GitHub), "Open to PM roles" status dot
- [ ] **DARK-01**: Dark mode toggle (moon/sun icon top-right), CSS class on `<html>`, localStorage persistence
- [ ] **DARK-02**: Respect `prefers-color-scheme` on first visit before localStorage
- [ ] **DARK-03**: Dark mode: deep charcoal #1C1C1E background, warm white text, accent color consistent
- [ ] **RESP-01**: Mobile-first responsive — full width on mobile, font sizes scale gracefully
- [ ] **A11Y-01**: Semantic HTML (nav, main, section, article), alt text on avatar, ARIA label on dark mode toggle
- [ ] **FALLBACK-01**: Avatar image missing → graceful initials placeholder (NS) in styled circle
- [ ] **PRINT-01**: Print stylesheet — hide nav and dark mode toggle, show content cleanly
- [ ] **ANIM-01**: Subtle fade-in on page load for bio section (staggered, ~150ms per paragraph)
- [ ] **ANIM-02**: Link hover underline slide-in animation

### Out of Scope

- Hero image or full-width banner — would distract from editorial, personality-first approach
- Heavy JavaScript or animation libraries — editorial minimalism requires lightweight performance
- Freelancer CTA language ("Ready to take your idea to the next level?") — wrong signal for PM pivot
- Third-person bio copy — must be first-person, direct, no buzzwords
- Tech stack as the hero of the page — skills are supporting evidence, not the headline

## Context

The current site is a dark dashboard-style developer portfolio (generic dev template). The spec document (portfolio-spec.md) describes a full transformation into an editorial, personality-first site inspired by Akash Bhadange's portfolio philosophy — lead with who Nitin is, let work be supporting evidence. The site is a single HTML file with CSS custom properties, Google Fonts, and minimal JS (dark mode toggle only).

Nitin is transitioning from full-stack developer to Technical PM / AI PM roles in the Indian startup ecosystem. The portfolio needs to signal product thinking and founder credibility, not just technical skill.

## Constraints

- **Framework**: Single HTML file (React JSX acceptable, HTML preferred for portability)
- **Dependencies**: None beyond Google Fonts + optional Lucide icons for social icons
- **Performance**: Lightweight — no heavy JS or animation libraries
- **Accessibility**: Proper semantic HTML, alt text, ARIA labels
- **Dark mode**: CSS class toggle on `<html>`, JS saves preference to localStorage

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Single HTML file approach | Portability, no build step, easy to deploy anywhere | — Pending |
| Editorial minimalism aesthetic | Communicates product thinking, not just dev skill | — Pending |
| Warm off-white/cream background (#F5F2ED) | Warm, human tone — not generic white or dark dev template | — Pending |
| Muted terracotta or warm sage green accent | Distinctive, not blue/purple like generic dev portfolios | — Pending |
| Serif display font + editorial body font | Personality-first, signals taste and design thinking | — Pending |
| Skills section below work/writing | Supporting evidence, not the headline | — Pending |
| PM Frameworks listed in skills | Signals transition deliberately without screaming it | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-20 after initialization*
