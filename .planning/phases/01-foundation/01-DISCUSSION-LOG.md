# Phase 1: Foundation — Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-05-20
**Phase:** 01-foundation
**Areas discussed:** Font Pairing, Accent Color, CSS Architecture, Existing Next.js Project, Google Fonts Loading, Dark Mode FOUC

---

## Font Pairing

| Option | Description | Selected |
|--------|-------------|----------|
| Playfair Display + Libre Baskerville | Spec-recommended — serif display + editorial serif body | ✓ |
| Cormorant Garamond + DM Sans | Research-recommended — serif display + geometric sans body | |
| Playfair Display + DM Sans | Serif display + clean sans body (hybrid) | |

**User's choice:** Playfair Display (display) + Libre Baskerville (body) — per spec
**Notes:** Auto-selected in `--auto` mode. Falls back through Georgia, serif stack. Google Fonts CDN with display=swap.

---

## Accent Color

| Option | Description | Selected |
|--------|-------------|----------|
| Muted Terracotta #C16E54 | Warm, editorial tone — distinctive on warm off-white | ✓ |
| Warm Sage Green | More subdued, nature-inspired | |

**User's choice:** Muted terracotta #C16E54
**Notes:** Auto-selected in `--auto` mode. Terracotta was mentioned first in spec and pairs better with warm off-white #F5F2ED.

---

## CSS Architecture

| Option | Description | Selected |
|--------|-------------|----------|
| Layered SMACSS | 8 layers: custom properties → reset → typography → layout → components → dark → print → responsive | ✓ |
| Flat approach | Simpler but harder to maintain as site grows | |

**User's choice:** Layered SMACSS-inspired approach
**Notes:** Auto-selected in `--auto` mode. Research confirmed SMACSS as maintainable for single-file CSS.

---

## Existing Next.js Project

| Option | Description | Selected |
|--------|-------------|----------|
| Create alongside | New index.html coexists with existing Next.js project | ✓ |
| Remove existing | Clean up existing files during Phase 1 | |

**User's choice:** Create new index.html alongside existing project
**Notes:** Auto-selected in `--auto` mode. Existing project cleanup deferred.

---

## Google Fonts Loading

| Option | Description | Selected |
|--------|-------------|----------|
| Preconnect + `<link>` with display=swap | Standard approach, ~200-400ms faster | ✓ |
| Self-hosted with font-display: optional | Better performance but more setup | |

**User's choice:** Preconnect + `<link>` tags with `display=swap`
**Notes:** Auto-selected in `--auto` mode. Preconnect to both fonts.googleapis.com and fonts.gstatic.com.

---

## Dark Mode FOUC Prevention

| Option | Description | Selected |
|--------|-------------|----------|
| Inline `<head>` script | Prevents flash of wrong theme before render | ✓ |
| CSS-only light-dark() | Simpler but can't match all theme requirements | |

**User's choice:** Inline `<head>` script approach
**Notes:** Auto-selected in `--auto` mode. Research found this is the only acceptable exception to "JS at end of body."

---

## the agent's Discretion

- Exact line-height values, spacing values, container max-width within 680-720px range, mobile breakpoints, CSS reset approach

## Deferred Ideas

- Existing Next.js project cleanup — separate phase
- Avatar image — needs user input
