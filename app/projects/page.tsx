"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function ProjectsPage() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const allProjects = [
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

  const handleProjectClick = (deployedLink: string) => {
    window.open(deployedLink, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#181616" }}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-[100] bg-[#181616] backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="text-lg sm:text-xl font-bold text-white transition-colors"
            >
              NITIN SHARMA
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-16 pt-32">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="text-green-400 text-sm font-mono mb-6">
            // Explore Work
          </p>
          <h1 className="text-5xl lg:text-6xl font-bold text-white">
            A SHOWCASE OF MY
          </h1>
          <h1 className="text-5xl lg:text-6xl font-bold text-white">
            LATEST PROJECTS
          </h1>
        </motion.div>

        {/* Decorative line */}
        <div className="relative mb-16">
          <div className="h-px bg-gray-600 w-full relative">
            <div className="absolute left-0 top-0 text-green-400 text-sm font-mono transform -translate-y-1/2">
              {"</"}
            </div>
            <div className="absolute right-0 top-0 text-green-400 text-sm font-mono transform -translate-y-1/2">
              {">"}
            </div>
          </div>
        </div>

        {/* Projects Grid - Same as Home Page */}
        <div className="space-y-32 mb-16">
          {allProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group cursor-pointer relative"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => handleProjectClick(project.deployedLink)}
            >
              {/* Project Container - Same as Home Page */}
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Side - Project Image */}
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </div>

                {/* Right Side - Project Info */}
                <div className="relative">
                  {/* Large project number in background */}
                  <div className="absolute -top-8 -right-4 text-[200px] font-bold text-gray-800/30 leading-none select-none z-0">
                    {String(index + 1).padStart(2, "0")}.
                  </div>

                  <div className="relative z-10 space-y-8">
                    {/* Header */}
                    <div className="text-right">
                      <p className="text-gray-400 text-sm mb-2">
                        {project.subtitle}
                      </p>
                      <h3 className="text-4xl lg:text-5xl font-bold text-green-400 group-hover:text-green-300 transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>

                    {/* Green Description Box */}
                    <div className="bg-green-400 rounded-2xl p-6 text-white relative">
                      <p className="text-lg leading-relaxed">
                        {project.description}
                      </p>
                      {/* Arrow pointing to features */}
                      <div className="absolute -bottom-2 left-8 w-4 h-4 bg-green-400 rotate-45"></div>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      {project.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center space-x-3"
                        >
                          <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                          <span className="text-gray-300 text-sm">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-3 pt-6">
                      {project.tags.map((tag) => (
                        <div
                          key={tag}
                          className="flex items-center space-x-2 text-gray-400"
                        >
                          <div className="w-6 h-6 bg-gray-700 rounded flex items-center justify-center">
                            <span className="text-xs">⚡</span>
                          </div>
                          <span className="text-sm">{tag}</span>
                        </div>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex space-x-4 pt-4">
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-green-400 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github size={24} />
                      </a>
                      <a
                        href={project.deployedLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-green-400 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={24} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Custom Cursor - Same as Home Page */}
      {hoveredProject !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed w-16 h-16 bg-green-400 rounded-full flex items-center justify-center pointer-events-none z-50"
          style={{
            left: mousePosition.x - 32,
            top: mousePosition.y - 32,
          }}
        >
          <ArrowUpRight size={24} className="text-white" />
        </motion.div>
      )}
    </main>
  );
}
