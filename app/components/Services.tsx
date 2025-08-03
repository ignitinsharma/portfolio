"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Plus, Minus } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export default function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(0) // First accordion open by default

  const services = [
    {
      id: "01",
      title: "Custom Web Development",
      description:
        "Build complete web applications from scratch — frontend to backend — optimized for speed, security, and scalability using modern frameworks like React, Next.js, and Node.js.",
    },
    {
      id: "02",
      title: "AI Integration & Development",
      description:
        "Integrate cutting-edge AI capabilities into your applications using Google Vertex AI, OpenAI APIs, and custom machine learning solutions for enhanced user experiences.",
    },
    {
      id: "03",
      title: "Frontend Engineering",
      description:
        "Create responsive, accessible user interfaces using React.js, TypeScript, Redux, and modern CSS frameworks like TailwindCSS and Chakra-UI.",
    },
    {
      id: "04",
      title: "Full Stack Application Development",
      description:
        "End-to-end development of complex web applications with modern architecture, database design, API development, and deployment using best practices.",
    },
  ]

  const toggleService = (index: number) => {
    setExpandedService(expandedService === index ? null : index)
  }

  return (
    <section id="services" className="py-32" style={{ backgroundColor: "#181616" }}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden">
              <Image
                src="/images/ai-developer-workspace.jpg"
                alt="AI-powered development workspace"
                width={600}
                height={400}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </motion.div>

          {/* Right - Content */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <p className="text-green-400 text-sm font-mono mb-6">// Service</p>
              <h2 className="text-5xl lg:text-6xl font-bold leading-tight text-white">
                End-to-End Web Development Services
              </h2>
            </motion.div>

            <div className="space-y-0">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="border-b border-gray-800 last:border-b-0"
                >
                  {/* Service Header - Clickable */}
                  <div
                    onClick={() => toggleService(index)}
                    className="group cursor-pointer py-8 hover:bg-black/30 transition-all duration-500 px-6 -mx-6 rounded-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-start space-x-8">
                        <span className="text-gray-500 text-sm font-mono">({service.id})</span>
                        <div className="flex-1">
                          <h3 className="text-2xl font-semibold group-hover:text-green-400 transition-colors duration-300 text-white">
                            {service.title}
                          </h3>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {expandedService === index ? (
                          <Minus
                            size={24}
                            className="text-green-400 group-hover:text-green-300 transition-all duration-300"
                          />
                        ) : (
                          <Plus
                            size={24}
                            className="text-gray-500 group-hover:text-green-400 transition-all duration-300"
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Service Description - Expandable */}
                  <AnimatePresence>
                    {expandedService === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-8 -mx-6">
                          <div className="ml-16">
                            <p className="text-gray-400 leading-relaxed text-lg">{service.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <a
                href="mailto:ignitinsharma@outlook.com?subject=Project Inquiry&body=Hi Nitin, I'd like to hire you for a project. Let's discuss the details."
                className="group flex items-center space-x-3 text-green-400 hover:text-green-300 transition-colors duration-300 text-lg"
              >
                <span>Hire Me</span>
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
