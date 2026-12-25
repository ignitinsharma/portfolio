export type ExpertiseItem = {
  id: "frontend" | "design" | "ai" | "research"
  title: string
  before: string
  highlight: string
  after: string
}

export const expertise: ExpertiseItem[] = [
  {
    id: "frontend",
    title: "Frontend architecture",
    before: "At Ablespace, I cut page load time by ",
    highlight: "1.2 seconds",
    after: " with code splitting and lazy loading.",
  },
  {
    id: "design",
    title: "Design systems",
    before: "I build accessible, ",
    highlight: "reusable components",
    after: " that keep interfaces consistent across products.",
  },
  {
    id: "ai",
    title: "AI integrations",
    before: "At Ablespace, I built an AI document workflow that reduced manual processing time by ",
    highlight: "65%",
    after: ".",
  },
  {
    id: "research",
    title: "Product research",
    before: "At Hiretivo, I tracked ",
    highlight: "44 screens",
    after: " and identified three points where users dropped off.",
  },
]
