export const profile = {
  name: "Nitin Sharma",
  handle: "iamanitinsharma",
  wordmark: "NITIN",
  title: "Full Stack Developer",
  /** Rotated by the hero typewriter. */
  roles: [
    "Full Stack Developer",
    "Building Hiretivo",
  ],
  meta: "India",
  age: 26,
  location: "India",
  timezone: "Asia/Kolkata",
  avatar: "/images/my_pic.jpg",
  email: "iamanitinsharma@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1rzydD2R905DRz60E6Mx6ukZKEWTkGsEE/view",
  calendlyUrl: "https://cal.com/ignitinsharma/15min",
  availability: "Open to Full Stack & Frontend roles",
} as const

/**
 * The About list. `strong` fragments are rendered as emphasised,
 * underlined spans - the same treatment the headline keywords get.
 */
export const bio: { text: string; strong?: string[] }[] = [
  {
    text: "I'm Nitin Sharma, a full-stack developer with ~3 years of experience in React, Next.js and Node.js.",
  },
  {
    text: "Currently freelancing and building Hiretivo, an AI resume tailoring tool.",
    strong: ["freelancing", "Hiretivo"],
  },
  {
    text: "Open to full-stack and frontend roles where I can build AI-powered products.",
    strong: ["full-stack and frontend", "AI-powered products"],
  },
  {
    text: "On the backend I work with Node.js, NestJS, FastAPI, PostgreSQL and MongoDB.",
    strong: ["Node.js, NestJS, FastAPI, PostgreSQL and MongoDB"],
  },
]

export type SocialLink = {
  name: string
  href: string
  /** External links open in a new tab and get rel=noopener. */
  isExternal: boolean
  icon: "resume" | "mail" | "github" | "linkedin" | "x" | "send"
}

export const socialLinks: SocialLink[] = [
  { name: "Resume", href: profile.resumeUrl, isExternal: true, icon: "resume" },
  {
    name: "GitHub",
    href: "https://github.com/ignitinsharma",
    isExternal: true,
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/ignitinsharma",
    isExternal: true,
    icon: "linkedin",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/iamanitinsharma",
    isExternal: true,
    icon: "x",
  },
  {
    name: "Email",
    href: `mailto:${profile.email}`,
    isExternal: true,
    icon: "mail",
  },
]
