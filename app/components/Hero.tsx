"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Hero() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  const titles = [
    "Frontend Developer",
    "UI Developer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden z-[10]"
      style={{ backgroundColor: "#181616" }}
    >
      {/* Background with consistent color */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "#181616" }}
      />

      {/* Green dot indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute top-8 left-4 sm:left-8 w-4 h-4 bg-green-400 rounded-full"
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 h-screen flex items-center">
        <div className="w-full relative">
          {/* Top section with intro text and name */}
          <div className="mb-8 sm:mb-12 lg:mb-16">
            {/* Add margin before intro text on medium screens */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-base sm:text-lg text-white mb-4 sm:mb-6 md:mb-8 font-normal md:mt-8"
            >
              {"Hey, 👋 I'm a "}
              <span className="inline-block min-w-[200px] sm:min-w-[250px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentTitleIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-green-400 font-semibold"
                  >
                    {titles[currentTitleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-none text-green-400"
            >
              NITIN SHARMA
            </motion.h1>
          </div>

          {/* Main content area */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left - Portrait and Contact */}
            <div className="relative order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.4 }}
                className="relative group"
              >
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto overflow-hidden rounded-full group-hover:scale-105 transition-transform duration-500">
                  <div className="absolute inset-0 bg-green-400/20 rounded-full blur-3xl scale-110 group-hover:scale-125 transition-transform duration-700 ease-out" />
                  <Image
                    src="https://github.com/ignitinsharma/projects-images/blob/main/my-images/myimage.png?raw=true"
                    alt="Nitin Sharma"
                    width={400}
                    height={400}
                    className="relative z-10 w-full h-full object-cover object-top rounded-full scale-125 group-hover:scale-150 transition-transform duration-700 ease-out"
                    priority
                  />
                </div>
              </motion.div>

              {/* Contact Info - Only Email */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-8 sm:mt-12 space-y-2 text-white text-center lg:text-left"
              >
                <div className="flex items-center justify-center lg:justify-start space-x-3">
                  <span className="text-sm font-normal">E</span>
                  <a
                    href="mailto:ignitinsharma@outlook.com"
                    className="font-normal text-sm sm:text-base hover:text-green-400 transition-colors"
                  >
                    ignitinsharma@outlook.com
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right - Description and Social */}
            <div className="space-y-6 sm:space-y-8 order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-700/50"
              >
                <p
                  className="text-white leading-relaxed font-normal text-sm sm:text-base"
                  style={{ fontSize: "16px", lineHeight: "26px" }}
                >
                  I craft fast, scalable, and user-friendly web applications
                  with modern JavaScript frameworks — combining React on the
                  frontend with robust server-side solutions using Node.js.
                </p>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex flex-wrap gap-4 sm:gap-8 text-xs sm:text-sm text-white justify-center lg:justify-start"
              >
                <a
                  href="https://www.linkedin.com/in/ignitinsharma/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors font-normal"
                >
                  / LinkedIn
                </a>
                <a
                  href="https://github.com/ignitinsharma/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors font-normal"
                >
                  / GitHub
                </a>
                <a
                  href="https://x.com/nitinbatman_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors font-normal !z-[10000000]"
                >
                  / X (Twitter)
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Vertical SCROLL text - Hide on small screens */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute right-4 sm:right-8 top-1/2 transform -translate-y-1/2 rotate-90 origin-center hidden sm:block"
        >
          <span className="text-green-400 text-sm font-mono tracking-wider">
            SCROLL
          </span>
        </motion.div>
      </div>
    </section>
  );
}
