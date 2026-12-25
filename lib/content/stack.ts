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
      { title: "React", href: "https://react.dev/", icon: "react" },
      { title: "Next.js", href: "https://nextjs.org/", icon: "nextdotjs" },
      { title: "TypeScript", href: "https://www.typescriptlang.org/", icon: "typescript" },
      { title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", icon: "javascript" },
      { title: "Tailwind CSS", href: "https://tailwindcss.com/", icon: "tailwindcss" },
      { title: "shadcn/ui", href: "https://ui.shadcn.com/", icon: "shadcnui" },
      { title: "Zustand", href: "https://zustand-demo.pmnd.rs/", icon: "generic-state" },
      { title: "Redux", href: "https://redux.js.org/", icon: "redux" },
    ],
  },
  {
    id: "02",
    category: "Backend",
    skills: [
      { title: "Node.js", href: "https://nodejs.org/", icon: "nodedotjs" },
      { title: "NestJS", href: "https://nestjs.com/", icon: "nestjs" },
      { title: "FastAPI", href: "https://fastapi.tiangolo.com/", icon: "fastapi" },
      { title: "PostgreSQL", href: "https://www.postgresql.org/", icon: "postgresql" },
      { title: "MongoDB", href: "https://www.mongodb.com/", icon: "mongodb" },
      { title: "Prisma", href: "https://www.prisma.io/", icon: "prisma" },
    ],
  },
  {
    id: "03",
    category: "AI / LLM",
    skills: [
      { title: "OpenAI API", href: "https://platform.openai.com/", icon: "openai" },
      { title: "OpenRouter", href: "https://openrouter.ai/", icon: "openrouter" },
      { title: "Ollama", href: "https://ollama.com/", icon: "ollama" },
    ],
  },
  {
    id: "04",
    category: "Cloud & Tools",
    skills: [
      { title: "AWS S3", href: "https://aws.amazon.com/s3/", icon: "generic-db" },
      { title: "Docker", href: "https://www.docker.com/", icon: "docker" },
      { title: "Git", href: "https://git-scm.com/", icon: "git" },
    ],
  },
]
