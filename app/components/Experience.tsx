"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  TrendingUp,
  Code,
  Database,
  Palette,
} from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      company: "STAMURAI",
      position: "FULL-STACK DEVELOPER",
      duration: "Aug 2023 – Present",
      location: "Remote",
      achievements: [
        "Developed an AI-powered chatbot for Ablespace using Vertex AI, enabling users to interact with the website and ask education-related queries, enhancing user support and engagement.",
        "Designed and built the 'IEP Document System' using React, TypeScript, Google Cloud Platform, and Vertex AI, reducing manual processing time by 65% and achieving 99% data accuracy.",
        "Created WCAG AA-compliant dashboards with React Query and Chart.js, improving user engagement by 22%.",
        "Optimized document generation (PDF/DOCX/CSV) with custom hooks, reducing generation time by 45%.",
        "Boosted Lighthouse scores to 95+ using code-splitting and lazy-loading, reducing load time by 40%.",
        "Migrated legacy code to modern hooks, cutting bundle size by 15%.",
      ],
      techStack: {
        Frontend: [
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Framer Motion",
        ],
        Backend: ["Node.js", "Nest.js", "REST APIs"],
        Database: ["MongoDB", "Firebase"],
        Cloud: ["Google Cloud Platform", "Vertex AI", "AWS"],
        Tools: ["Git", "VS Code", "Postman", "Figma"],
      },
      current: true,
    },
    {
      company: "ADVISIONS RESEARCH",
      position: "FRONTEND DEVELOPER INTERN",
      duration: "Jan 2023 – June 2023",
      location: "Remote",
      achievements: [
        "Refactored legacy CSS to Tailwind CSS, trimming bundle size by 22% and improving mobile UI across 15+ components.",
        "Built lazy-loaded product pages in React, boosting mobile conversion rates by 14%.",
        "Built numerous reusable UI components to streamline development and maintain consistency across the application.",
        "Collaborated with backend teams to integrate REST APIs seamlessly, improving data handling efficiency and user experience.",
      ],
      techStack: {
        Frontend: ["React", "JavaScript", "Tailwind CSS", "HTML/CSS"],
        Backend: ["REST APIs", "JSON"],
        Tools: ["Git", "VS Code", "Chrome DevTools"],
      },
      current: false,
    },
  ];

  return (
    <section
      id="experience"
      className="py-32"
      style={{ backgroundColor: "#181616" }}
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="text-green-400 text-sm font-mono mb-6">// Experience</p>
          <h2 className="text-5xl lg:text-6xl font-bold text-white">
            Professional Journey
          </h2>
        </motion.div>

        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-700 hidden lg:block">
                <div className="absolute top-8 left-0 transform -translate-x-1/2 w-4 h-4 bg-green-400 rounded-full"></div>
                {!exp.current && index < experiences.length - 1 && (
                  <div className="absolute bottom-0 left-0 transform -translate-x-1/2 w-2 h-2 bg-gray-600 rounded-full"></div>
                )}
              </div>

              {/* Content */}
              <div className="lg:ml-12 space-y-8">
                {/* Header */}
                <div className="space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-2">
                        {exp.company}
                      </h3>
                      <p className="text-xl text-green-400 font-semibold">
                        {exp.position}
                      </p>
                    </div>

                    {exp.current && (
                      <div className="flex items-center space-x-2 bg-green-400/10 text-green-400 px-4 py-2 rounded-full border border-green-400/20">
                        <TrendingUp size={16} />
                        <span className="text-sm font-medium">
                          Current Role
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-gray-400">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Tech Stack */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-2 mb-4">
                    <Code className="text-green-400" size={20} />
                    <h4 className="text-lg font-semibold text-white">
                      Tech Stack
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.entries(exp.techStack).map(
                      ([category, technologies]) => (
                        <div key={category} className="space-y-3">
                          <div className="flex items-center space-x-2">
                            {category === "Frontend" && (
                              <Palette className="text-blue-400" size={16} />
                            )}
                            {category === "Backend" && (
                              <Code className="text-green-400" size={16} />
                            )}
                            {category === "Database" && (
                              <Database className="text-purple-400" size={16} />
                            )}
                            {category === "Cloud" && (
                              <TrendingUp
                                className="text-orange-400"
                                size={16}
                              />
                            )}
                            {category === "Tools" && (
                              <Code className="text-gray-400" size={16} />
                            )}
                            <span className="text-sm font-medium text-gray-300">
                              {category}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {technologies.map((tech: string) => (
                              <span
                                key={tech}
                                className="px-3 py-1 bg-gray-800/50 border border-gray-700/50 rounded-full text-xs text-gray-300 hover:text-green-400 transition-colors"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </motion.div>

                {/* Achievements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <h4 className="text-lg font-semibold text-white">
                    Key Achievements
                  </h4>
                  <ul className="space-y-3">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <span className="text-green-400 mt-2">•</span>
                        <span className="text-gray-300 text-sm leading-relaxed">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Separator */}
                {index < experiences.length - 1 && (
                  <div className="pt-8">
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="relative">
            <div className="h-px bg-gradient-to-r from-transparent via-green-400 to-transparent w-full"></div>
            <div className="absolute left-0 top-0 text-green-400 text-sm font-mono transform -translate-y-1/2">
              {"</"}
            </div>
            <div className="absolute right-0 top-0 text-green-400 text-sm font-mono transform -translate-y-1/2">
              {">"}
            </div>
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
