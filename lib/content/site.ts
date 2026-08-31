import { profile } from "./profile"

export const siteUrl = "https://ignitinsharma.vercel.app"

export const socialPreviewTitle = "Nitin Sharma | Full Stack Developer & Founder"
export const socialPreviewDescription =
  "Full-stack developer building Hiretivo, with work across React, Next.js, Node.js, and AI-powered products. Three years shipping real product."
export const socialPreviewImage = {
  url: `${siteUrl}/images/profile_pic.JPG`,
  width: 800,
  height: 800,
  alt: "Nitin Sharma — Full Stack Developer & Founder @ Hiretivo",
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

export const skillsVenn = {
  image: "/images/profile_pic.JPG",
  skills: {
    top: "Frontend Architecture",
    left: "Design Systems",
    right: "Growth & GTM",
    bottom: "Product Thinking\n& User Research",
  },
}

export const footer = {
  text: "Designed and developed by",
  developer: profile.name,
  note: "Built in the open.",
}
