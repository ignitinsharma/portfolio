export type Experience = {
  id: string
  company: string
  role: string
  location: string
  /** Rendered as "start - end"; omit `end` for an ongoing role. */
  period: { start: string; end?: string }
  logo?: string
  website?: string
  isCurrent?: boolean
}

export const experiences: Experience[] = [
  {
    id: "hiretivo",
    company: "Hiretivo",
    role: "Building Hiretivo",
    location: "Remote",
    period: { start: "Apr 2026" },
    website: "https://hiretivo.com",
    logo: "/logos/hiretivo.png",
    isCurrent: true,
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Freelance Developer",
    location: "Remote",
    period: { start: "Jun 2026" },
    logo: "/logos/freelance.svg",
    isCurrent: true,
  },
  {
    id: "ablespace",
    company: "Ablespace",
    role: "Full-stack Developer",
    location: "Remote",
    period: { start: "Aug 2023", end: "Jun 2026" },
    website: "https://ablespace.io",
    logo: "/logos/ablespace.svg",
    isCurrent: false,
  },
  {
    id: "advisions",
    company: "Advisions Research",
    role: "Frontend Developer Intern",
    location: "Remote",
    period: { start: "2023", end: "2023" },
    logo: "/logos/advisions.svg",
  },
]
