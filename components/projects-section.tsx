import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function ProjectsSection() {
  return (
    <div className="space-y-4 md:space-y-6">
      <Link href="/projects">
        <div
          className="border border-gray-800/50 rounded-xl p-4 md:p-6 relative overflow-hidden h-48 md:h-64 hover:bg-gray-800/30 transition-colors cursor-pointer group"
          style={{ backgroundColor: "#110f0f" }}
        >
          <div className="absolute top-3 md:top-4 right-3 md:right-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-800/50 rounded-lg flex items-center justify-center group-hover:bg-gray-700/50 transition-colors">
              <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
            </div>
          </div>

          <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6">
            <h3 className="text-xl md:text-2xl font-bold mb-1 md:mb-2 text-foreground">VIEW</h3>
            <h3 className="text-xl md:text-2xl font-bold text-foreground">PROJECTS</h3>
          </div>

          <div className="absolute bottom-4 md:bottom-6 right-4 md:right-6">
            <div className="text-2xl md:text-4xl font-bold opacity-10 text-foreground">{}</div>
          </div>
        </div>
      </Link>
    </div>
  )
}
