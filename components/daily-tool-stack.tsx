import { Code, MessageSquare, Search, Github, Figma } from "lucide-react"

const dailyTools = [
  {
    name: "VS Code",
    icon: Code,
  },
  {
    name: "ChatGPT",
    icon: MessageSquare,
  },
  {
    name: "Google",
    icon: Search,
  },
  {
    name: "Stack Overflow",
    icon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M15 21h-10v-2h10v2zm6-11.665l-1.621-9.335-1.993.346 1.62 9.335 1.994-.346zm-5.964 6.937l-9.746-.975-.186 2.016 9.755.879.177-1.92zm.538-2.587l-9.276-2.608-.526 1.954 9.306 2.5.496-1.846zm1.204-2.413l-8.297-4.864-1.029 1.743 8.298 4.865 1.028-1.744zm1.866-1.467l-5.339-7.829-1.672 1.14 5.339 7.829 1.672-1.14zm-2.644 4.195v8h-12v-8h-2v10h16v-10h-2z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: Github,
  },
  {
    name: "Figma",
    icon: Figma,
  },
]

export function DailyToolStack() {
  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-1">DAILY</h2>
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-1">Tool</h2>
        <h2 className="text-xl md:text-2xl font-bold text-foreground">STACK.</h2>
      </div>

      <div className="flex items-center gap-2 md:gap-3 overflow-x-auto pb-2">
        {dailyTools.map((tool, index) => {
          const IconComponent = tool.icon
          return (
            <div
              key={index}
              className="w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden bg-card border border-border hover:scale-105 transition-transform cursor-green-dot flex-shrink-0 group relative"
              title={tool.name}
            >
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
              </div>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                {tool.name}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
