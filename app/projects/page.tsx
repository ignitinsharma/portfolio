import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "SocialBuzz",
    subtitle: "Featured project",
    description:
      "A full-featured social media application built with the MERN stack (MongoDB, Express.js, React.js, Node.js), Chakra UI for styling, and JWT for authentication. Users can register, log in, post content, like posts, follow other users, and leave comments. Includes modern UI/UX and responsive design.",
    image: "/images/socialbuzz.png",
    features: [
      "User registration & login",
      "JWT authentication",
      "Create, like, and comment on posts",
      "Follow/unfollow users",
      "Profile management",
      "Cloudinary image uploads",
      "Responsive design",
      "Modern UI/UX with Chakra UI",
    ],
    tags: [
      "ReactJS",
      "Redux",
      "Chakra UI",
      "MongoDB",
      "Express.js",
      "Node.js",
      "JWT",
      "Cloudinary",
    ],
    githubLink: "https://github.com/ignitinsharma/socialbuzz",
    deployedLink: "https://socialbuzz.vercel.app/",
  },
  {
    title: "Portfolio",
    subtitle: "Featured project",
    description:
      "A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, dark theme, and a professional design showcasing web development skills and projects.",
    image: "/images/portfoliov2.png",
    features: [
      "Modern Design: Clean, professional dark theme with green accents",
      "Responsive: Fully responsive across all devices",
      "Smooth Animations: Framer Motion powered animations",
      "Interactive Components: Custom cursor, smooth scrolling, and hover effects",
      "Performance Optimized: Built with Next.js 15 for optimal performance",
      "TypeScript: Full type safety throughout the application",
      "Accessibility: WCAG compliant with proper semantic HTML",
    ],
    tags: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Radix UI",
      "Lucide React",
      "React Hook Form",
      "Zod",
      "Vercel",
    ],
    githubLink: "https://github.com/ignitinsharma/portfolio-v2",
    deployedLink: "https://portfolio-v2-beta-brown.vercel.app/",
  },
  {
    title: "Clothyard",
    subtitle: "Featured project",
    description:
      "A shopping mall–based retailer of casual apparel and accessories, principally targeting young adults and teenagers. Built with modern React architecture and responsive design.",
    image: "/images/clothyard.png",
    features: [
      "User authentication system",
      "Shopping cart functionality",
      "Product catalog with filters",
      "Responsive design",
      "Payment integration",
      "Modern UI/UX design",
    ],
    tags: ["ReactJS", "Redux", "Chakra-UI", "MongoDB"],
    githubLink: "https://github.com/PriyanshuPatil/Clotheyard.com",
    deployedLink: "https://clotheyard1.netlify.app/",
  },
  {
    title: "BumbleBee",
    subtitle: "Featured project",
    description:
      "A car rental platform inspired by Zoomcar, providing seamless vehicle booking experience with modern UI/UX design and comprehensive rental management system.",
    image: "/images/zoomcar.png",
    features: [
      "Vehicle search & booking",
      "User dashboard",
      "Rental management",
      "Payment integration",
      "Location-based search",
      "Real-time availability",
    ],
    tags: ["ReactJS", "Redux", "JavaScript", "CSS3"],
    githubLink: "https://github.com/Suneet25/zoomcar-clone",
    deployedLink: "https://sick-insect-8581.vercel.app/",
  },
  {
    title: "Booking Platform",
    subtitle: "Featured project",
    description:
      "A comprehensive travel booking platform for hotels, flights, and tour packages. Features advanced search functionality and user-friendly booking experience.",
    image: "/images/booking.png",
    features: [
      "Hotel & flight search",
      "Advanced filtering",
      "Booking management",
      "User reviews system",
      "Payment gateway",
      "Responsive design",
    ],
    tags: ["HTML5", "CSS3", "React", "MUI"],
    githubLink: "https://github.com/ignitinsharma/Booking.com-Clone",
    deployedLink: "https://mybooking-com.vercel.app/",
  },
  {
    title: "Todo App",
    subtitle: "Featured project",
    description:
      "A clean and intuitive task management application with features to add, edit, delete, and mark tasks as completed. Built with modern React architecture.",
    image: "/images/todo.png",
    features: [
      "Task CRUD operations",
      "Mark as completed",
      "Local storage",
      "Clean UI design",
      "Responsive layout",
      "Modern animations",
    ],
    tags: ["HTML5", "CSS3", "ReactJS"],
    githubLink: "https://github.com/ignitinsharma/todo_reactjs",
    deployedLink: "https://todo-by-nitin.netlify.app/",
  },
  {
    title: "Youtube Platform",
    subtitle: "Featured project",
    description:
      "A video platform with search functionality, responsive design, and modern JavaScript implementation. Features video browsing and search capabilities.",
    image: "/images/youtube.png",
    features: [
      "Video search functionality",
      "Responsive design",
      "API integration",
      "Modern UI/UX",
      "Video player",
      "Search filters",
    ],
    tags: ["HTML5", "CSS3", "JavaScript"],
    githubLink: "https://github.com/ignitinsharma/youtube_clone",
    deployedLink: "https://youtube-clone-nitin.netlify.app/",
  },
  {
    title: "Weather App",
    subtitle: "Featured project",
    description:
      "A weather application using OpenWeather API with current weather conditions, forecasts, and location-based weather data with clean interface.",
    image: "/images/weather.png",
    features: [
      "Current weather data",
      "Weather forecasts",
      "Location-based search",
      "API integration",
      "Responsive design",
      "Clean interface",
    ],
    tags: ["HTML5", "CSS3", "JavaScript"],
    githubLink: "https://github.com/ignitinsharma/weather-project",
    deployedLink: "https://weather-forecast-nitin.netlify.app/",
  },
];

export default function ProjectsPage() {
  return (
    <div
      className="min-h-screen text-foreground"
      style={{ backgroundColor: "#110f0f" }}
    >
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold">PROJECTS.</h1>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border border-gray-800/50 rounded-xl p-6 space-y-4"
              style={{ backgroundColor: "#110f0f" }}
            >
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  {project.subtitle}
                </p>
                <h3 className="text-xl font-bold text-foreground">
                  {project.title}
                </h3>
              </div>

              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.description}
              </p>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-foreground">
                  Key Features:
                </h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-foreground rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-800/50 hover:bg-gray-800/30 cursor-green-dot bg-transparent"
                  style={{ backgroundColor: "#110f0f" }}
                  asChild
                >
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-800/50 hover:bg-gray-800/30 cursor-green-dot bg-transparent"
                  style={{ backgroundColor: "#110f0f" }}
                  asChild
                >
                  <a
                    href={project.deployedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
