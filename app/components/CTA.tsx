"use client"

import { motion } from "framer-motion"

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden" style={{ backgroundColor: "#181616" }}>
      {/* Background with exact gradient from screenshot */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#181616] via-[#181616] to-green-900/30"></div>

      {/* Additional green glow effect */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-1/2 bg-green-400/10 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-12 relative"
        >
          {/* Green dot indicator */}
          <div className="absolute top-0 right-0 w-4 h-4 bg-green-400 rounded-full"></div>

          <h2 className="text-5xl lg:text-7xl font-black leading-tight text-white tracking-tight">
            READY TO TAKE YOUR
            <br />
            <span className="relative inline-block">
              IDEA TO{" "}
              <a href="mailto:ignitinsharma@outlook.com?subject=New Project Inquiry&body=Hi Nitin, I have a project idea and would like to discuss it with you. Let's take it to the next level!">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="inline-flex items-center justify-center w-40 h-40 bg-green-400 text-gray-900 rounded-full font-bold text-xl hover:bg-green-300 transition-colors duration-300 mx-4"
                >
                  Start Project
                </motion.button>
              </a>
            </span>
            <br />
            THE NEXT LEVEL?
          </h2>
        </motion.div>
      </div>

      {/* Decorative line at bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="container mx-auto px-6">
          <div className="relative">
            <div className="h-px bg-gradient-to-r from-transparent via-green-400 to-transparent w-full"></div>
            <div className="absolute left-0 top-0 text-green-400 text-sm font-mono">{"</"}</div>
            <div className="absolute right-0 top-0 text-green-400 text-sm font-mono">{">"}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
