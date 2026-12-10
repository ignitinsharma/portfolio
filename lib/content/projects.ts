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
    slug: "moodbuff",
    title: "Moodbuff",
    description: "An online store for gym wear and activewear.",
    image: "/projects/moodbuff.webp",
    links: {
      website: "https://moodbuff.com/",
    },
    technologies: ["Shopify"],
    status: "live",
  },
  {
    slug: "hiretivo",
    title: "Hiretivo",
    description: "A self-hosted workspace for tailoring resumes and tracking job applications.",
    image: "/projects/hiretivo.webp",
    links: {
      website: "https://hiretivo.com/",
      github: "https://github.com/ignitinsharma/hiretivo",
    },
    technologies: ["Next.js", "PostgreSQL", "Docker"],
    status: "live",
  },
  {
    slug: "triveda-naturals",
    title: "Triveda Naturals",
    description: "A Shopify ecommerce store with Razorpay for payments and Shiprocket for shipping and delivery.",
    image: "/projects/triveda-naturals.webp",
    links: {
      website: "https://trivedanaturals.com/",
    },
    technologies: ["Shopify"],
    status: "live",
  },
  {
    slug: "boothops",
    title: "BoothOps",
    description: "A field operations workspace for election campaigns.",
    image: "/projects/boothops.webp",
    links: {
      website: "https://boothops-staging-gamma.vercel.app/",
    },
    technologies: [],
    status: "live",
  },
  {
    slug: "vareno",
    title: "Vareno",
    subheading: "India's #1 Marketplace Agency",
    description:
      "Agency site for Vareno — India's marketplace agency, built with a focus on clean information architecture and performance.",
    image: "/projects/vareno.webp",
    links: {
      website: "https://vareno-git-main-ignitinsharmas-projects.vercel.app/",
    },
    technologies: ["Next.js", "TypeScript", "TailwindCSS"],
    status: "live",
  },
  {
    slug: "keystone",
    title: "Keystone",
    description: "Browse rentals and manage listings, leases, rent, and maintenance.",
    image: "/projects/keystone.webp",
    links: {
      website: "https://keystone-rust-five.vercel.app",
      github: "https://github.com/ignitinsharma/keystone",
    },
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
    status: "live",
  },
  {
    slug: "canopy",
    title: "Canopy Configurator",
    description: "Customize a tent in 2D and see the design on a 3D model.",
    image: "/projects/canopy.webp",
    links: {
      website: "https://canopy-configurator-zeta.vercel.app",
      github: "https://github.com/ignitinsharma/canopy-configurator",
    },
    technologies: ["React", "TypeScript", "Three.js", "Konva"],
    status: "live",
  },
  {
    slug: "socialbuzz",
    title: "SocialBuzz",
    subheading: "MERN social media app",
    description:
      "MERN social media app with auth, posts, likes, and follows — full-stack with JWT auth and real-time interactions.",
    image: "/projects/socialbuzz.webp",
    links: {
      github: "https://github.com/ignitinsharma/socialbuzz",
    },
    technologies: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    status: "live",
  },
  {
    slug: "bumblebee",
    title: "BumbleBee",
    subheading: "Car rental platform",
    description:
      "Car rental platform inspired by Zoomcar — search, filter, and booking flows for vehicle rentals.",
    image: "/projects/bumblebee.webp",
    links: {
      github: "https://github.com/Suneet25/zoomcar-clone",
    },
    technologies: ["React", "JavaScript", "MongoDB"],
    status: "live",
  },
  {
    slug: "clothyard",
    title: "Clothyard",
    subheading: "Shopping experience",
    description:
      "Shopping experience for casual apparel and accessories — product listing, cart, and checkout flows.",
    image: "/projects/clothyard.webp",
    links: {
      github: "https://github.com/PriyanshuPatil/Clotheyard.com",
    },
    technologies: ["React", "JavaScript", "CSS"],
    status: "live",
  },
  {
    slug: "booking-platform",
    title: "Booking Platform",
    subheading: "Travel booking UI",
    description:
      "Travel booking UI for hotels, flights, and packages — inspired by Booking.com with rich filtering and search.",
    image: "/projects/booking-platform.webp",
    links: {
      github: "https://github.com/ignitinsharma/Booking.com-Clone",
    },
    technologies: ["React", "JavaScript", "CSS"],
    status: "live",
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    subheading: "Next.js portfolio",
    description:
      "Next.js portfolio with responsive UI and dark theme — editorial, personality-first design.",
    image: "/projects/portfolio.webp",
    links: {
      github: "https://github.com/ignitinsharma/portfolio-v2",
    },
    technologies: ["Next.js", "TypeScript", "TailwindCSS"],
    status: "live",
  },
]
