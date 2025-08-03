import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Projects - Nitin Sharma | Full Stack Developer",
  description:
    "Explore my portfolio of web development projects. From custom web applications to modern frontend designs, see how I bring ideas to life.",
}

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
