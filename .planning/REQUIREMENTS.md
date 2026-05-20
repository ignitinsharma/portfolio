# Requirements: Nitin Sharma Portfolio

**Defined:** 2026-05-20
**Core Value:** Communicate in 10 seconds that this person builds things, thinks about products deeply, and is transitioning from dev to PM with founder credibility backing it up.

## v1 Requirements

### Layout & Structure

- [ ] **LAYOUT-01**: Single-column layout, max-width ~680-720px, centered, with generous vertical spacing
- [ ] **LAYOUT-02**: Header with avatar (circular, top-left), name, handle in italic
- [ ] **LAYOUT-03**: Navigation with Home / Work / Writing / Contact links and dark mode toggle

### Bio

- [ ] **BIO-01**: Three justified bio paragraphs with italic emphasis on product/company names

### Work

- [ ] **WORK-01**: WORK section with Hiretivo (primary), ABlespace (current), Advisions Research (past) listings
- [ ] **WORK-02**: Project list items with icon/emoji, bold name, muted separator, description, optional tag pill
- [ ] **WORK-03**: Hiretivo row is static (no link — pre-launch), other rows clickable if linked

### Writing

- [ ] **WRITING-01**: WRITING section with build-in-public description and Twitter link

### Skills

- [ ] **SKILL-01**: STACK section with grouped pill/tag layout — Frontend, Backend, AI/Product Tools, Dev Tools, PM Frameworks
- [ ] **SKILL-02**: Pill style: full border-radius, 1px muted border, transparent/subtle bg, no colored backgrounds

### Dividers

- [ ] **DIVIDER-01**: Two traffic-light dot dividers (red #E5534B, yellow #E9A028, green #57AB5A) separating sections

### Footer

- [ ] **FOOTER-01**: Footer with "Say hello" mailto, social links (Twitter, LinkedIn, GitHub), "Open to PM roles" status dot

### Dark Mode

- [ ] **DARK-01**: Dark mode toggle (moon/sun icon top-right), CSS class on `<html>`, localStorage persistence
- [ ] **DARK-02**: Respect `prefers-color-scheme` on first visit before localStorage
- [ ] **DARK-03**: Dark mode: deep charcoal #1C1C1E background, warm white text, accent color consistent

### Responsive

- [ ] **RESP-01**: Mobile-first responsive — full width on mobile, font sizes scale gracefully

### Accessibility

- [ ] **A11Y-01**: Semantic HTML (nav, main, section, article), alt text on avatar, ARIA label on dark mode toggle

### Fallbacks & Edge Cases

- [ ] **FALLBACK-01**: Avatar image missing → graceful initials placeholder (NS) in styled circle

### Print

- [ ] **PRINT-01**: Print stylesheet — hide nav and dark mode toggle, show content cleanly

### Animations

- [ ] **ANIM-01**: Subtle fade-in on page load for bio section (staggered, ~150ms per paragraph)
- [ ] **ANIM-02**: Link hover underline slide-in animation

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

- **ANALYTICS-01**: Optional analytics (Plausible/Fathom) — add after sharing portfolio
- **RESUME-01**: Resume download link — add when needed for applications
- **CONTACT-01**: Contact form via Formspree — nice-to-have enhancement

## Out of Scope

| Feature | Reason |
|---------|--------|
| Hero image or full-width banner | Distracts from editorial, personality-first approach |
| Heavy JavaScript or animation libraries | Editorial minimalism requires lightweight performance |
| Freelancer CTA language | Wrong signal for PM pivot |
| Third-person bio copy | Must be first-person, direct, no buzzwords |
| Tech stack as page hero | Skills are supporting evidence, not the headline |
| React/Next.js framework | Single HTML is more portable for this purpose |
| TailwindCSS or CSS framework | CSS custom properties provide sufficient abstraction |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| LAYOUT-01 | Phase 1 - Foundation | Pending |
| LAYOUT-02 | Phase 2 - Content Sections | Pending |
| LAYOUT-03 | Phase 2 - Content Sections | Pending |
| BIO-01 | Phase 2 - Content Sections | Pending |
| WORK-01 | Phase 2 - Content Sections | Pending |
| WORK-02 | Phase 2 - Content Sections | Pending |
| WORK-03 | Phase 2 - Content Sections | Pending |
| WRITING-01 | Phase 2 - Content Sections | Pending |
| SKILL-01 | Phase 3 - Visual Polish | Pending |
| SKILL-02 | Phase 3 - Visual Polish | Pending |
| DIVIDER-01 | Phase 3 - Visual Polish | Pending |
| FOOTER-01 | Phase 2 - Content Sections | Pending |
| DARK-01 | Phase 3 - Visual Polish | Pending |
| DARK-02 | Phase 3 - Visual Polish | Pending |
| DARK-03 | Phase 3 - Visual Polish | Pending |
| RESP-01 | Phase 4 - QA & Edge Cases | Pending |
| A11Y-01 | Phase 4 - QA & Edge Cases | Pending |
| FALLBACK-01 | Phase 2 - Content Sections | Pending |
| PRINT-01 | Phase 4 - QA & Edge Cases | Pending |
| ANIM-01 | Phase 3 - Visual Polish | Pending |
| ANIM-02 | Phase 3 - Visual Polish | Pending |

**Coverage:**
- v1 requirements: 21 total
- Mapped to phases: 21
- Unmapped: 0 ✓

---
*Requirements defined: 2026-05-20*
*Last updated: 2026-05-20 after initial definition*
