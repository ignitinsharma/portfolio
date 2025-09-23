import { Calendar, MapPin } from "lucide-react"

const experiences = [
  {
    company: "STAMURAI",
    role: "FULL-STACK DEVELOPER",
    period: "Aug 2023 - Present",
    location: "Remote",
    current: true,
  },
  {
    company: "ADVISIONS RESEARCH",
    role: "FRONTEND DEVELOPER INTERN",
    period: "Jan 2023 - June 2023",
    location: "Remote",
    current: false,
  },
]

export function ExperienceSection() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-bold text-foreground">EXPERIENCE.</h2>
      </div>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="border border-gray-800/50 rounded-xl p-4 md:p-6"
            style={{ backgroundColor: "#110f0f" }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">{exp.company}</h3>
                <p className="text-foreground font-bold text-sm">{exp.role}</p>
              </div>
              {exp.current && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#4ade80" }}></div>
                  <span className="text-xs" style={{ color: "#4ade80" }}>
                    Current Role
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{exp.period}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>{exp.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
