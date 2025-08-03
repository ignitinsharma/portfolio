"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState, useEffect } from "react"
import { ArrowUpRight, Github, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const projects = [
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
  ]

  const handleProjectClick = (deployedLink: string) => {
    window.open(deployedLink, "_blank", "noopener,noreferrer")
  }

  return (
    <section id="projects" className="py-32" style={{ backgroundColor: "#181616" }}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="text-green-400 text-sm font-mono mb-6">// Explore Work</p>
          <h2 className="text-5xl lg:text-6xl font-bold text-white">A Showcase of My Latest Projects</h2>
        </motion.div>

        <div className="space-y-32 mb-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer relative"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => handleProjectClick(project.deployedLink)}
            >
              {/* Project Container */}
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
                      <p className="text-gray-400 text-sm mb-2">{project.subtitle}</p>
                      <h3 className="text-4xl lg:text-5xl font-bold text-green-400 group-hover:text-green-300 transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>

                    {/* Green Description Box */}
                    <div className="bg-green-400 rounded-2xl p-6 text-white relative">
                      <p className="text-lg leading-relaxed">{project.description}</p>
                      {/* Arrow pointing to features */}
                      <div className="absolute -bottom-2 left-8 w-4 h-4 bg-green-400 rotate-45"></div>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      {project.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-3 pt-6">
                      {project.tags.map((tag) => (
                        <div key={tag} className="flex items-center space-x-2 text-gray-400">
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

        {/* View More Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/projects">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-400 text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-green-300 transition-colors text-lg"
            >
              View More Projects
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* Custom Cursor */}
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
    </section>
  )
}
