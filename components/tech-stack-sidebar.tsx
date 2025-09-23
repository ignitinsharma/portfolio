import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink } from "lucide-react";

const techStacks = {
  "Frontend Technologies": [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Next.js",
    "Redux",
    "MobX",
    "TailwindCSS",
    "Chakra-UI",
    "Mobx",
    "Mantine",
    "Shadcn",
  ],
  "Backend & AI Development": [
    "Node.js",
    "Express.js",
    "NestJS",
    "MongoDB",
    "Mongoose",
    "Google Vertex AI",
    "OpenAI API",
  ],
  "Development Tools & Platforms": [
    "Git",
    "GitHub",
    "Postman",
    "Docker",
    "AWS",
    "Vercel",
    "Netlify",
  ],
};

export function TechStackSidebar() {
  return (
    <div className="space-y-4">
      <div
        className="rounded-xl p-4 md:p-6 border border-gray-800/50"
        style={{ backgroundColor: "#110f0f" }}
      >
        <div className="flex items-center gap-2 mb-4 md:mb-6">
          <div className="text-xl md:text-2xl font-mono">{"{ }"}</div>
          <div>
            <h2 className="text-lg md:text-xl font-bold text-foreground">
              TECH
            </h2>
            <h2 className="text-lg md:text-xl font-bold text-foreground">
              STACK
            </h2>
          </div>
        </div>

        <div className="space-y-4 md:space-y-6">
          {Object.entries(techStacks).map(([category, technologies]) => (
            <div key={category}>
              <h3 className="text-xs md:text-sm font-medium text-foreground mb-2 md:mb-3">
                {category}:
              </h3>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="bg-secondary/50 text-secondary-foreground hover:bg-secondary/70 transition-colors text-xs px-2 md:px-3 py-1"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 flex flex-col flex-start">
        <Button
          variant="outline"
          size="sm"
          className="w-full flex items-center gap-2 border-gray-800/50 hover:bg-gray-800/30 cursor-green-dot bg-transparent"
          style={{ backgroundColor: "#110f0f" }}
          asChild
        >
          <a
            href="https://drive.google.com/file/d/1rzydD2R905DRz60E6Mx6ukZKEWTkGsEE/view"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="w-4 h-4" />
            View Resume
          </a>
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="w-full flex items-center gap-2 border-gray-800/50 hover:bg-gray-800/30 cursor-green-dot bg-transparent"
          style={{ backgroundColor: "#110f0f" }}
          asChild
        >
          <a
            href="https://drive.google.com/uc?export=download&id=1rzydD2R905DRz60E6Mx6ukZKEWTkGsEE"
            download="Resume.pdf"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </Button>
      </div>
    </div>
  );
}
