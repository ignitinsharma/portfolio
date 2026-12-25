import { profile } from "./profile"

export const siteUrl = "https://ignitinsharma.vercel.app"

export const socialPreviewTitle = "Nitin Sharma | Full Stack Developer · Building Hiretivo"
export const socialPreviewDescription =
  "Full-stack developer with ~3 years of experience in React, Next.js and Node.js. Currently freelancing and building Hiretivo, an AI resume tailoring tool."
export const socialPreviewImage = {
  url: `${siteUrl}${profile.avatar}`,
  width: 971,
  height: 888,
  alt: "Nitin Sharma — Full Stack Developer · Building Hiretivo",
}

export const navLinks = [
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
]

/** In-page anchors, kept in one place so the nav and the sections agree. */
export const sectionIds = {
  about: "about",
  connect: "connect",
  experience: "experience",
  projects: "projects",
  stack: "stack",
  activity: "activity",
  achievements: "achievements",
  contact: "contact",
} as const

export const footer = {
  text: "Designed and developed by",
  developer: profile.name,
  note: "Built in the open.",
}
