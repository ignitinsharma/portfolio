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
    description:
      "A Shopify storefront for gym wear and activewear. Shoppers can browse collections, choose product variants, and add items to their cart. Cashfree handles checkout payments and Shiprocket handles shipping.",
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
    description:
      "A self-hosted job search workspace that turns a reusable career profile into tailored resumes and cover letters. Job seekers can review their fit for a posting, export documents as PDFs, and track applications from draft to offer.",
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
    description:
      "A Shopify storefront where customers can browse the catalog and place orders. Razorpay handles online payments, and Shiprocket supports order fulfilment and delivery.",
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
    description:
      "An election campaign workspace for monitoring booth coverage, assigning people and tasks, and tracking issues and activity. Admins manage accounts, permissions, and imports, while leaders coordinate their assigned constituencies. Field workers use a mobile workspace to complete tasks and report issues for their assigned booths.",
    image: "/projects/boothops.webp",
    links: {
      website: "https://boothops-staging-gamma.vercel.app/",
      github: "https://github.com/ignitinsharma/booth",
    },
    technologies: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
    status: "live",
  },
  {
    slug: "vareno",
    title: "Vareno",
    subheading: "India's #1 Marketplace Agency",
    description:
      "A website for a marketplace agency that helps businesses sell online. It introduces the agency and gives prospective clients a place to learn what it does.",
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
    description:
      "A rental marketplace where visitors can filter listings and request property visits. Property managers use a separate workspace to manage units, tenants, and leases, record monthly rent, and track maintenance requests.",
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
    description:
      "A product configurator for applying artwork to eight printable tent panels in 2D and previewing it on a live 3D model. Customers can get a price, download a production PDF, and send their configuration to a demo cart.",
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
      "A MERN social app with account signup and JWT-based sign-in. Members can publish posts, like and comment on them, and follow other users.",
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
      "A collaborative self-drive car rental demo with vehicle browsing and a signed-in booking flow. I built the vehicle sorting and filters, car detail pages, location selection, and the protected step leading to payment.",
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
      "An apparel storefront demo where shoppers can filter and sort products, sign in, and go from cart to checkout. It also includes an admin area.",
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
      "A React travel booking prototype that explores how users search, filter, and browse travel options. It models the discovery experience of an online travel agency.",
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
      "My developer portfolio presents my work history, selected projects, and technical skills. Visitors can browse a dedicated projects page, see GitHub activity, and use a keyboard-accessible command menu to navigate the site.",
    image: "/projects/portfolio.webp",
    links: {
      website: "https://ignitinsharma.vercel.app/",
      github: "https://github.com/ignitinsharma/portfolio",
    },
    technologies: ["Next.js", "TypeScript", "TailwindCSS"],
    status: "live",
  },
]
