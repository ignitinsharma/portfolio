export const profile = {
  name: "Nitin Sharma",
  handle: "iamanitinsharma",
  wordmark: "NITIN",
  title: "Full Stack Developer",
  /** Rotated by the hero typewriter. */
  roles: [
    "Full Stack Developer",
    "Founder @ Hiretivo",
    "Product Thinker",
  ],
  meta: "India",
  age: 26,
  location: "India",
  timezone: "Asia/Kolkata",
  /** Shown by default; the hero switch flips between this and the photo. */
  avatar: "/images/profile_pic.JPG",
  avatarPhoto: "/images/profile_pic.JPG",
  email: "iamanitinsharma@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1rzydD2R905DRz60E6Mx6ukZKEWTkGsEE/view",
  calendlyUrl: "https://cal.com/ignitinsharma/15min",
  availability: "Open to Full Stack, Frontend & GTM roles",
} as const

/**
 * The About list. `strong` fragments are rendered as emphasised,
 * underlined spans - the same treatment the headline keywords get.
 */
export const bio: { text: string; strong?: string[] }[] = [
  {
    text: "I'm Nitin Sharma (aka @iamanitinsharma) — a full-stack developer with three years of writing real code across React, Next.js, Node and the whole product stack.",
  },
  {
    text: "Currently working at Ablespace and building Hiretivo on the side — an AI-powered job matching platform I'm building solo, sharing the build publicly on X.",
    strong: ["Ablespace", "Hiretivo"],
  },
  {
    text: "On the backend I work with Node.js, NestJS, Express, Prisma, PostgreSQL and MongoDB, with a bias toward strong validation and shipping fast.",
    strong: ["Node.js, NestJS, Express, Prisma, PostgreSQL and MongoDB"],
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
  { name: "Contact", href: "/contact", isExternal: false, icon: "send" },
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
