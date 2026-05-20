# Roadmap: Nitin Sharma Portfolio

**Created:** 2026-05-20
**Granularity:** Coarse
**Total Phases:** 4
**v1 Requirements:** 21
**Coverage:** 21/21 (100%)

---

## Core Value

Communicate in 10 seconds that this person builds things, thinks about products deeply, and is transitioning from dev to PM with founder credibility backing it up.

---

## Phases

- [ ] **Phase 1: Foundation** - HTML skeleton, editorial typography, single-column layout, and CSS custom property design tokens
- [ ] **Phase 2: Content Sections** - All content sections with real copy: header, navigation, bio, work, writing, footer, avatar fallback
- [ ] **Phase 3: Visual Polish** - Dark mode, traffic-light dividers, skill pills, fade-in animations, link hover effects
- [ ] **Phase 4: QA & Edge Cases** - Responsive refinements, print stylesheet, accessibility audit, final polish

---

## Phase Details

### Phase 1: Foundation
**Goal**: The page has a solid semantic HTML skeleton with editorial typography and responsive single-column layout. CSS custom properties define all design tokens for consistent theming.

**Depends on**: Nothing

**Requirements**: LAYOUT-01

**Success Criteria** (what must be TRUE):
1. Page renders in a single centered column with max-width ~680-720px and generous vertical spacing
2. Text uses serif fonts (Playfair Display for display, Libre Baskerville for body) with comfortable line-height
3. Background uses warm off-white (#F5F2ED) as the light theme foundation with editorial cream tone
4. CSS custom properties are defined on `:root` for all colors, fonts, and spacing tokens — everything downstream references these variables exclusively
5. Google Fonts load with `display=swap` to prevent layout shift, with fallback font stacks declared

**Plans**: 1 plan

Plans:
- [ ] 01-01-PLAN.md — Build HTML skeleton with editorial typography, single-column layout, and CSS custom property design token system

**UI hint**: yes

---

### Phase 2: Content Sections
**Goal**: All content sections are present with real copy, proper structure, and interactive elements. The page communicates Nitin's story through header, bio, work history, writing, and footer.

**Depends on**: Phase 1

**Requirements**: LAYOUT-02, LAYOUT-03, BIO-01, WORK-01, WORK-02, WORK-03, WRITING-01, FOOTER-01, FALLBACK-01

**Success Criteria** (what must be TRUE):
1. Header shows circular avatar (or initials "NS" in styled circle if image is missing), name, and italicized handle — all top-left aligned
2. Navigation shows Home / Work / Writing / Contact links with a non-functional dark mode toggle (moon/sun icon) top-right
3. Bio section renders 3 justified paragraphs with italicized product/company names (Hiretivo, ABlespace, Advisions Research)
4. Work section lists Hiretivo (static — no link, pre-launch), ABlespace (clickable), Advisions Research (clickable) with icon/emoji, bold name, muted separator, description, and optional tag pill on each row
5. Writing section shows "Building in public on Twitter" with a working Twitter/X link
6. Footer includes "Say hello" mailto link, social links (Twitter, LinkedIn, GitHub), and a green "Open to PM roles" status dot

**Plans**: TBD

**UI hint**: yes

---

### Phase 3: Visual Polish
**Goal**: Dark mode works seamlessly, visual signature elements are polished, and subtle animations add editorial refinement. The skills section and traffic-light dividers complete the visual identity.

**Depends on**: Phase 2

**Requirements**: SKILL-01, SKILL-02, DIVIDER-01, DARK-01, DARK-02, DARK-03, ANIM-01, ANIM-02

**Success Criteria** (what must be TRUE):
1. Dark mode toggle switches between light and deep charcoal (#1C1C1E) themes, persisting choice across page reloads via localStorage
2. Dark mode respects `prefers-color-scheme` on first visit before any user interaction (no flash of unstyled content)
3. Two traffic-light dot dividers (red #E5534B, yellow #E9A028, green #57AB5A) separate bio/work and work/writing sections
4. STACK section renders 5 grouped pill categories (Frontend, Backend, AI/Product Tools, Dev Tools, PM Frameworks) with border-only styling: full border-radius, 1px muted border, transparent background, no colored fills
5. Bio paragraphs fade in sequentially on page load (~150ms stagger) with `prefers-reduced-motion` respected
6. Link underlines animate in with a slide-in effect on hover across all content sections

**Plans**: TBD

**UI hint**: yes

---

### Phase 4: QA & Edge Cases
**Goal**: The site works correctly across all devices, assistive technologies, print output, and edge cases. Nothing breaks when real people visit.

**Depends on**: Phase 3

**Requirements**: RESP-01, A11Y-01, PRINT-01

**Success Criteria** (what must be TRUE):
1. Page renders correctly on mobile (375px, full-width), tablet (768px), and desktop (1024px+) — font sizes scale gracefully, no horizontal overflow, no broken layouts
2. Print stylesheet produces clean text output with nav, dark mode toggle, and interactive elements hidden — content prints on white background
3. Semantic HTML elements (nav, main, section, article) used throughout; avatar has meaningful alt text; dark mode toggle has descriptive ARIA label
4. All interactive elements (nav links, social links, dark mode toggle) are keyboard-navigable with visible focus indicators

**Plans**: TBD

**UI hint**: yes

---

## Dependency Graph

```
Phase 1: Foundation
    ↓
Phase 2: Content Sections
    ↓
Phase 3: Visual Polish
    ↓
Phase 4: QA & Edge Cases
```

---

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 0/1 | Planned | - |
| 2. Content Sections | 0/0 | Not started | - |
| 3. Visual Polish | 0/0 | Not started | - |
| 4. QA & Edge Cases | 0/0 | Not started | - |

---

## Coverage Map

| Requirement | Phase | Status |
|-------------|-------|--------|
| LAYOUT-01 | Phase 1 | Pending |
| LAYOUT-02 | Phase 2 | Pending |
| LAYOUT-03 | Phase 2 | Pending |
| BIO-01 | Phase 2 | Pending |
| WORK-01 | Phase 2 | Pending |
| WORK-02 | Phase 2 | Pending |
| WORK-03 | Phase 2 | Pending |
| WRITING-01 | Phase 2 | Pending |
| SKILL-01 | Phase 3 | Pending |
| SKILL-02 | Phase 3 | Pending |
| DIVIDER-01 | Phase 3 | Pending |
| FOOTER-01 | Phase 2 | Pending |
| DARK-01 | Phase 3 | Pending |
| DARK-02 | Phase 3 | Pending |
| DARK-03 | Phase 3 | Pending |
| RESP-01 | Phase 4 | Pending |
| A11Y-01 | Phase 4 | Pending |
| FALLBACK-01 | Phase 2 | Pending |
| PRINT-01 | Phase 4 | Pending |
| ANIM-01 | Phase 3 | Pending |
| ANIM-02 | Phase 3 | Pending |

**Coverage:** 21/21 v1 requirements mapped ✓
