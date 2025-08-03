import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import CustomCursor from "./components/CustomCursor"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Nitin Sharma - Full Stack Developer",
  description:
    "Highly skilled Full-Stack Developer specializing in React.js, TypeScript, and modern frameworks. 2+ years of experience building accessible web applications.",
  keywords: "Full Stack Developer, React.js, TypeScript, Next.js, Web Development, Frontend Developer",
  authors: [{ name: "Nitin Sharma" }],
  openGraph: {
    title: "Nitin Sharma - Full Stack Developer",
    description: "Highly skilled Full-Stack Developer specializing in React.js, TypeScript, and modern frameworks.",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`scroll-smooth smooth-scroll ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="text-white antialiased font-sans" style={{ backgroundColor: "#181616" }} suppressHydrationWarning={true}>
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
