import Image from "next/image";
import { EditorialThemeToggle } from "@/components/editorial-theme-toggle";
import { CallLink, SayHelloLink } from "@/components/say-hello-link";

const resumeUrl =
  "https://drive.google.com/file/d/1rzydD2R905DRz60E6Mx6ukZKEWTkGsEE/view";

const workItems = [
  {
    name: "Hiretivo",
    description: "AI-powered skills-based job matching platform",
    href: "https://hiretivo.com",
    mark: "H",
    tags: ["Founder", "Building"],
  },
  {
    name: "Ablespace",
    description: "Full-stack developer shipping frontend and backend",
    href: "https://ablespace.io",
    mark: "A",
    tags: ["Full-time", "Current"],
  },
  {
    name: "Advisions Research",
    description: "Frontend developer intern, first dev role",
    href: "",
    mark: "AR",
    tags: ["Past"],
  },
];

const skillGroups = [
  {
    label: "Frontend",
    skills: [
      "React.js",
      "Next.js 14",
      "TypeScript",
      "JavaScript ES6+",
      "Tailwind CSS",
      "Shadcn/ui",
      "Chakra UI",
      "Zustand",
      "Redux",
      "MobX",
      "React Query",
    ],
  },
  {
    label: "Backend",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "Auth.js v5",
      "JWT",
      "Webhook Handling",
    ],
  },
  {
    label: "AI / LLM",
    skills: [
      "OpenAI APIs",
      "Google Vertex AI",
      "Claude API",
      "Streaming Responses",
      "Prompt Engineering",
    ],
  },
  {
    label: "Cloud & Tools",
    skills: [
      "Vercel",
      "GCP",
      "Cloudflare R2",
      "NeonDB",
      "Upstash Redis",
      "Resend",
      "GA4",
      "Git",
      "CI/CD",
      "Figma",
      "Claude code",
      "Opencode",
      "Cursor",
      "VS Code",
    ],
  },
];

const projectItems = [
  {
    name: "Vareno",
    description: "India's #1 Marketplace Agency",
    href: "https://vareno.in",
    mark: "V",
    tags: ["Agency"],
  },
  {
    name: "SocialBuzz",
    description: "MERN social media app with auth, posts, likes, and follows",
    href: "https://github.com/ignitinsharma/socialbuzz",
    mark: "SB",
    tags: ["MERN"],
  },
  {
    name: "Portfolio",
    description: "Next.js portfolio with responsive UI and dark theme",
    href: "https://github.com/ignitinsharma/portfolio-v2",
    mark: "P",
    tags: ["Next.js"],
  },
  {
    name: "Clothyard",
    description: "Shopping experience for casual apparel and accessories",
    href: "https://github.com/PriyanshuPatil/Clotheyard.com",
    mark: "C",
    tags: ["React"],
  },
  {
    name: "BumbleBee",
    description: "Car rental platform inspired by Zoomcar",
    href: "https://github.com/Suneet25/zoomcar-clone",
    mark: "BB",
    tags: ["React"],
  },
  {
    name: "Booking Platform",
    description: "Travel booking UI for hotels, flights, and packages",
    href: "https://github.com/ignitinsharma/Booking.com-Clone",
    mark: "BP",
    tags: ["React"],
  },
  {
    name: "Todo App",
    description: "Task management app with local task workflows",
    href: "https://github.com/ignitinsharma/todo_reactjs",
    mark: "T",
    tags: ["React"],
  },
  {
    name: "Youtube Platform",
    description: "Video browsing and search interface",
    href: "https://github.com/ignitinsharma/youtube_clone",
    mark: "YT",
    tags: ["JS"],
  },
  {
    name: "Weather App",
    description: "Weather search app using OpenWeather data",
    href: "https://github.com/ignitinsharma/weather-project",
    mark: "W",
    tags: ["API"],
  },
];

function TrafficLights() {
  return (
    <div
      className="traffic-lights shell animate-in animate-delay-4"
      aria-hidden="true"
    >
      <span className="traffic-dot traffic-dot-red" />
      <span className="traffic-dot traffic-dot-yellow" />
      <span className="traffic-dot traffic-dot-green" />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <header className="shell site-header animate-in animate-delay-1">
        <div className="avatar-mark" aria-label="Nitin Sharma profile photo">
          <Image
            src="/images/profile_pic.JPG"
            alt="Nitin Sharma"
            width={48}
            height={48}
            className="profile-photo"
            priority
          />
        </div>
        <h1>
          Nitin Sharma <em>aka</em> @iamanitinsharma
        </h1>
      </header>

      <nav
        className="shell site-nav animate-in animate-delay-2"
        aria-label="Primary"
      >
        <div className="nav-links">
          <a className="is-active" href="#home">
            Home
          </a>
          <a href="#work">Work</a>
          <a href="#writing">Writing</a>
          <a href="#contact">Contact</a>
        </div>
        <EditorialThemeToggle />
      </nav>

      <main id="home">
        <section
          className="shell bio-section animate-in animate-delay-3"
          aria-label="Intro"
        >
          <p>
            I&apos;m a full-stack developer with three years of writing real
            code across React, Next.js, Node, and the whole product stack.
            Currently working at <em>Ablespace</em> and building{" "}
            <em>Hiretivo</em> on the side.
          </p>
          <p>
            <em>Hiretivo</em> is an AI-powered job matching platform I&apos;m
            building solo. I share the build publicly on X: architecture calls,
            product decisions, dead ends, shipped features, and the parts of
            building that usually stay hidden.
          </p>
          <p className="contact-line">
            <SayHelloLink /> or follow me on{" "}
            <a
              href="https://x.com/iamanitinsharma"
              target="_blank"
              rel="noreferrer"
            >
              X
            </a>
            ,{" "}
            <a
              href="https://linkedin.com/in/ignitinsharma"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            , or{" "}
            <a
              href="https://github.com/ignitinsharma"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            ,{" "}
            <a href={resumeUrl} target="_blank" rel="noreferrer">
              Resume
            </a>
            , or{" "}
            <CallLink />
            .
          </p>
        </section>

        <TrafficLights />

        <section
          id="work"
          className="shell content-section animate-in animate-delay-5"
        >
          <h2>Work</h2>
          <div className="project-list">
            {workItems.map((item, index) => {
              const content = (
                <>
                  <span className={`project-mark project-mark-${index + 1}`}>
                    {item.mark}
                  </span>
                  <span className="project-copy">
                    <strong>{item.name}</strong>
                    <span className="project-separator" aria-hidden="true">
                      /
                    </span>
                    <span>{item.description}</span>
                  </span>
                  <span className="project-tags">
                    {item.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </span>
                </>
              );

              return item.href ? (
                <a
                  className="project-item"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  key={item.name}
                >
                  {content}
                </a>
              ) : (
                <div className="project-item" key={item.name}>
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        <TrafficLights />

        <section
          id="projects"
          className="shell content-section animate-in animate-delay-6"
        >
          <h2>Projects</h2>
          <div className="project-list">
            {projectItems.map((item, index) => (
              <a
                className="project-item"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                key={item.name}
              >
                <span
                  className={`project-mark project-mark-${(index % 5) + 4}`}
                >
                  {item.mark}
                </span>
                <span className="project-copy">
                  <strong>{item.name}</strong>
                  <span className="project-separator" aria-hidden="true">
                    /
                  </span>
                  <span>{item.description}</span>
                </span>
                <span className="project-tags">
                  {item.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </span>
              </a>
            ))}
          </div>
        </section>

        <TrafficLights />

        <section
          id="writing"
          className="shell content-section writing-section animate-in animate-delay-7"
        >
          <h2>Writing</h2>
          <p>
            I write about what I&apos;m building: the engineering decisions, AI
            product experiments, architecture tradeoffs, and lessons from
            shipping <em>Hiretivo</em> in public.
          </p>
          <a
            className="text-link"
            href="https://x.com/iamanitinsharma"
            target="_blank"
            rel="noreferrer"
          >
            @iamanitinsharma on X
          </a>
        </section>

        <TrafficLights />

        <section
          id="stack"
          className="shell content-section stack-section animate-in animate-delay-8"
        >
          <h2>Stack</h2>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.label}>
                <h3>{group.label}</h3>
                <div className="skill-pills">
                  {group.skills.map((skill) => (
                    <span className="pill" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className="shell site-footer animate-in animate-delay-9"
      >
        <div className="footer-links">
          <SayHelloLink />
          <span aria-hidden="true">/</span>
          <a href="https://x.com/iamanitinsharma" target="_blank" rel="noreferrer">
            X
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="https://linkedin.com/in/ignitinsharma"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="https://github.com/ignitinsharma"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <span aria-hidden="true">/</span>
          <a href={resumeUrl} target="_blank" rel="noreferrer">
            Resume
          </a>
          <span aria-hidden="true">/</span>
          <CallLink />
        </div>
      </footer>
    </>
  );
}
