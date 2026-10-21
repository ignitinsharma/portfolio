export type Project = {
  slug: string
  title: string
  subheading?: string
  description: string
  image: string
  /** Optional clip played on hover, with `image` as the poster frame. */
  video?: string
  links: { website?: string; github?: string }
  technologies: string[]
  status: "live" | "building"
}

/**
 * Order matters: the home page shows the first two, and the projects
 * page lists all of them.
 */
export const projects: Project[] = [
  {
    slug: "bigbutter",
    title: "Big Butter",
    subheading: "AI-powered semantic notes",
    description:
      "Semantic note-taking app where AI auto-generates titles, summaries, tags, and buckets for your notes. Features voice input, hybrid search, and full local/offline support with Ollama.",
    image: "/projects/bigbutter.svg",
    links: {
      github: "https://github.com/ignitinsharma/bigbutter",
    },
    technologies: ["Next.js", "FastAPI", "PostgreSQL", "pgvector", "OpenAI", "Ollama"],
    status: "building",
  },
  {
    slug: "vareno",
    title: "Vareno",
    subheading: "India's #1 Marketplace Agency",
    description:
      "Agency site for Vareno — India's marketplace agency, built with a focus on clean information architecture and performance.",
    image: "/projects/vareno.svg",
    links: {
      website: "https://vareno.in",
    },
    technologies: ["Next.js", "TypeScript", "TailwindCSS"],
    status: "live",
  },
  {
    slug: "socialbuzz",
    title: "SocialBuzz",
    subheading: "MERN social media app",
    description:
      "MERN social media app with auth, posts, likes, and follows — full-stack with JWT auth and real-time interactions.",
    image: "/projects/socialbuzz.svg",
    links: {
      github: "https://github.com/ignitinsharma/socialbuzz",
    },
    technologies: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    status: "live",
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    subheading: "Next.js portfolio",
    description:
      "Next.js portfolio with responsive UI and dark theme — editorial, personality-first design.",
    image: "/projects/portfolio.svg",
    links: {
      github: "https://github.com/ignitinsharma/portfolio-v2",
    },
    technologies: ["Next.js", "TypeScript", "TailwindCSS"],
    status: "live",
  },
  {
    slug: "clothyard",
    title: "Clothyard",
    subheading: "Shopping experience",
    description:
      "Shopping experience for casual apparel and accessories — product listing, cart, and checkout flows.",
    image: "/projects/clothyard.svg",
    links: {
      github: "https://github.com/PriyanshuPatil/Clotheyard.com",
    },
    technologies: ["React", "JavaScript", "CSS"],
    status: "live",
  },
  {
    slug: "bumblebee",
    title: "BumbleBee",
    subheading: "Car rental platform",
    description:
      "Car rental platform inspired by Zoomcar — search, filter, and booking flows for vehicle rentals.",
    image: "/projects/bumblebee.svg",
    links: {
      github: "https://github.com/Suneet25/zoomcar-clone",
    },
    technologies: ["React", "JavaScript", "MongoDB"],
    status: "live",
  },
  {
    slug: "booking-platform",
    title: "Booking Platform",
    subheading: "Travel booking UI",
    description:
      "Travel booking UI for hotels, flights, and packages — inspired by Booking.com with rich filtering and search.",
    image: "/projects/booking-platform.svg",
    links: {
      github: "https://github.com/ignitinsharma/Booking.com-Clone",
    },
    technologies: ["React", "JavaScript", "CSS"],
    status: "live",
  },
  {
    slug: "todo-app",
    title: "Todo App",
    subheading: "Task management",
    description:
      "Task management app with local task workflows — CRUD, filters, and persistent state.",
    image: "/projects/todo-app.svg",
    links: {
      github: "https://github.com/ignitinsharma/todo_reactjs",
    },
    technologies: ["React", "JavaScript"],
    status: "live",
  },
  {
    slug: "youtube-platform",
    title: "Youtube Platform",
    subheading: "Video browsing",
    description:
      "Video browsing and search interface — explore and search YouTube-style video content.",
    image: "/projects/youtube-platform.svg",
    links: {
      github: "https://github.com/ignitinsharma/youtube_clone",
    },
    technologies: ["JavaScript", "API", "CSS"],
    status: "live",
  },
  {
    slug: "weather-app",
    title: "Weather App",
    subheading: "OpenWeather search",
    description:
      "Weather search app using OpenWeather data — city search, current conditions, and forecast display.",
    image: "/projects/weather-app.svg",
    links: {
      github: "https://github.com/ignitinsharma/weather-project",
    },
    technologies: ["JavaScript", "API", "CSS"],
    status: "live",
  },
]
