export type StackCategory = {
  id: string
  category: string
  /**
   * `icon` is a simple-icons slug, or one of the generic keys the Stack
   * component maps to a neutral mark for things that have no brand.
   *
   * `href` is kept as a reference but is deliberately not rendered - the
   * chips are buttons that go nowhere. Switch them back to links and it
   * is already here.
   */
  skills: { title: string; href: string; icon: string }[]
}

export const stack: StackCategory[] = [
  {
    id: "01",
    category: "Frontend",
    skills: [
      { title: "React.js", href: "https://react.dev/", icon: "react" },
      { title: "Next.js 14", href: "https://nextjs.org/", icon: "nextdotjs" },
      { title: "TypeScript", href: "https://www.typescriptlang.org/", icon: "typescript" },
      { title: "JavaScript ES6+", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", icon: "javascript" },
      { title: "Tailwind CSS", href: "https://tailwindcss.com/", icon: "tailwindcss" },
      { title: "Shadcn/ui", href: "https://ui.shadcn.com/", icon: "shadcnui" },
      { title: "Chakra UI", href: "https://chakra-ui.com/", icon: "chakraui" },
      { title: "Zustand", href: "https://zustand-demo.pmnd.rs/", icon: "generic-state" },
      { title: "Redux", href: "https://redux.js.org/", icon: "redux" },
      { title: "React Query", href: "https://tanstack.com/query/latest", icon: "reactquery" },
    ],
  },
  {
    id: "02",
    category: "Backend",
    skills: [
      { title: "Node.js", href: "https://nodejs.org/", icon: "nodedotjs" },
      { title: "NestJS", href: "https://nestjs.com/", icon: "nestjs" },
      { title: "Express.js", href: "https://expressjs.com/", icon: "express" },
      { title: "Prisma ORM", href: "https://www.prisma.io/", icon: "prisma" },
      { title: "PostgreSQL", href: "https://www.postgresql.org/", icon: "postgresql" },
      { title: "MongoDB", href: "https://www.mongodb.com/", icon: "mongodb" },
      { title: "REST APIs", href: "https://developer.mozilla.org/en-US/docs/Glossary/REST", icon: "generic-api" },
      { title: "Auth.js v5", href: "https://authjs.dev/", icon: "generic-auth" },
      { title: "JWT", href: "https://jwt.io/", icon: "generic-auth" },
    ],
  },
  {
    id: "03",
    category: "AI / LLM",
    skills: [
      { title: "OpenAI APIs", href: "https://platform.openai.com/", icon: "openai" },
      { title: "Google Vertex AI", href: "https://cloud.google.com/vertex-ai", icon: "googlecloud" },
      { title: "Claude API", href: "https://www.anthropic.com/api", icon: "claude" },
      { title: "Streaming Responses", href: "https://developer.mozilla.org/en-US/docs/Web/API/Streams_API", icon: "generic-api" },
      { title: "Prompt Engineering", href: "https://platform.openai.com/docs/guides/prompt-engineering", icon: "generic-ai" },
    ],
  },
  {
    id: "04",
    category: "Cloud & Tools",
    skills: [
      { title: "Vercel", href: "https://vercel.com/", icon: "vercel" },
      { title: "GCP", href: "https://cloud.google.com/", icon: "googlecloud" },
      { title: "Cloudflare R2", href: "https://www.cloudflare.com/developer-platform/r2/", icon: "cloudflare" },
      { title: "NeonDB", href: "https://neon.tech/", icon: "generic-db" },
      { title: "Upstash Redis", href: "https://upstash.com/", icon: "redis" },
      { title: "Resend", href: "https://resend.com/", icon: "generic-mail" },
      { title: "GA4", href: "https://analytics.google.com/", icon: "googleanalytics" },
      { title: "Git", href: "https://git-scm.com/", icon: "git" },
      { title: "Figma", href: "https://www.figma.com/", icon: "figma" },
      { title: "Cursor", href: "https://cursor.com/", icon: "cursor" },
      { title: "VS Code", href: "https://code.visualstudio.com/", icon: "generic-editor" },
    ],
  },
]
