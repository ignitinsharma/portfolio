# Portfolio — Nitin Sharma

Personal portfolio for **Nitin Sharma** — Full Stack Developer & Founder @ Hiretivo.

Live: **https://ignitinsharma.vercel.app**

Built by transplanting `new_portfoilio` UI (Pratham template: Next 15 + React 19, Tailwind v4, Framer Motion, Lenis, shadcn/ui) with Nitin’s data (work, projects, stack).

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS v4** + `tw-animate-css`
- **Framer Motion** + **Lenis** (smooth scroll)
- **shadcn/ui** + Radix primitives
- **Nodemailer** for contact form

## Content (single source of truth)

All personal data lives in `lib/content/`:

| File | What it drives |
|------|----------------|
| `profile.ts` | name, handle, avatar, email, cal.com, resume, bio, socialLinks |
| `site.ts` | siteUrl, SEO, OpenGraph, footer, skillsVenn |
| `experience.ts` | Work / experience section |
| `projects.ts` | Home + `/projects` + command menu |
| `stack.ts` | Stack chips |
| `milestones.ts` | Achievements section |

Edit there — every surface updates.

## Local Development

```bash
pnpm install
pnpm dev
# or
npm install
npm run dev
```

Open http://localhost:3000

## Env vars

| Variable | Purpose |
|----------|---------|
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` `SMTP_FROM` | Contact form relay |
| `CONTACT_TO` | Where contact messages are delivered (defaults to `iamanitinsharma@gmail.com`) |
| `GITHUB_TOKEN` / `NEXT_PUBLIC_GITHUB_TOKEN` | GitHub contributions graph |
| `GITHUB_USERNAME` | GitHub user for activity graph (defaults to `ignitinsharma`) |

## Deploy

Vercel project `portfolio-v2` (`prj_hHGp7xFJ0ID4PbJVYaL7M4eU8DwB`) bound to this repo. Push to `main` auto-deploys to `https://ignitinsharma.vercel.app`.
