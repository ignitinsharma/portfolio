"use client"

import { motion } from "framer-motion"

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Plan & Architect",
      description:
        "Before writing a single line of code, I dive deep into understanding the project goals, user needs, and technical constraints.",
    },
    {
      number: "02",
      title: "Build & Develop",
      description:
        "Build pixel-perfect user interfaces and robust backend systems in parallel. I ensure that every component—UI or API—is maintainable.",
    },
    {
      number: "03",
      title: "Launch & Support",
      description:
        "I also provide post-launch monitoring, performance optimization, and ongoing iteration support to keep your product growing.",
    },
  ]

  return (
    <section className="py-32 relative" style={{ backgroundColor: "#181616" }}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="text-green-400 text-sm font-mono mb-6">// Process</p>
          <h2 className="text-5xl lg:text-6xl font-bold text-white">My Development Work Process</h2>
        </motion.div>

        {/* Decorative line with green dot */}
        <div className="relative mb-16">
          <div className="h-px bg-gray-600 w-full relative">
            <div className="absolute left-0 top-0 text-green-400 text-sm font-mono transform -translate-y-1/2">
              {"</"}
            </div>
            <div className="absolute right-0 top-0 text-green-400 text-sm font-mono transform -translate-y-1/2">
              {">"}
            </div>
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-0">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="p-12 h-full">
                {/* Large Number with cut-off effect */}
                <div className="relative mb-8 overflow-hidden">
                  <div className="text-8xl lg:text-9xl font-bold text-green-400 leading-none relative">
                    <span className="inline-block transform translate-x-8">{step.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-6">
                  <h3 className="text-2xl lg:text-3xl font-bold text-white">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-lg">{step.description}</p>
                </div>
              </div>

              {/* Vertical Separator */}
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-gray-700 hidden lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
