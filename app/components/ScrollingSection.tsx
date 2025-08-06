"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function ScrollingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Background text opacity - only show during scrolling section
  const backgroundTextOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.8, 1],
    [0, 1, 1, 0]
  );

  // More controlled scroll thresholds for better image visibility
  // Each image gets a larger scroll range to be visible
  // First image starts later to avoid showing during About section
  const image1Opacity = useTransform(scrollYProgress, [0.1, 0.2, 0.35, 0.45], [0, 1, 1, 0]);
  const image1Scale = useTransform(
    scrollYProgress,
    [0.1, 0.2, 0.35, 0.45],
    [0.8, 1, 1, 0.8]
  );
  const image1Rotate = useTransform(
    scrollYProgress,
    [0.1, 0.2, 0.35, 0.45],
    [-15, 0, 0, 15]
  );

  const image2Opacity = useTransform(
    scrollYProgress,
    [0.35, 0.45, 0.6, 0.7],
    [0, 1, 1, 0]
  );
  const image2Scale = useTransform(
    scrollYProgress,
    [0.35, 0.45, 0.6, 0.7],
    [0.8, 1, 1, 0.8]
  );
  const image2Rotate = useTransform(
    scrollYProgress,
    [0.35, 0.45, 0.6, 0.7],
    [15, 0, 0, -15]
  );

  const image3Opacity = useTransform(scrollYProgress, [0.6, 0.7, 0.85, 0.95], [0, 1, 1, 0]);
  const image3Scale = useTransform(
    scrollYProgress,
    [0.6, 0.7, 0.85, 0.95],
    [0.8, 1, 1, 0.8]
  );
  const image3Rotate = useTransform(
    scrollYProgress,
    [0.6, 0.7, 0.85, 0.95],
    [-10, 0, 0, 10]
  );

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh] overflow-hidden"
      style={{ backgroundColor: "#181616" }}
    >
      {/* Scrolling Text Background - Only show during scrolling section */}
      <motion.div 
        style={{ opacity: backgroundTextOpacity }}
        className="fixed inset-0 z-[0] flex items-center justify-center pointer-events-none"
      >
        <div className="relative w-full h-full flex items-center overflow-hidden">
          {/* First scrolling text */}
          <motion.div
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              duration: 75,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
              repeatType: "loop",
            }}
            className="absolute whitespace-nowrap text-8xl lg:text-9xl font-black text-gray-500/50 select-none flex-shrink-0"
            style={{ minWidth: "200%" }}
          >
            NITIN SHARMA ✱ NITIN SHARMA ✱ NITIN SHARMA ✱ NITIN SHARMA ✱ NITIN
            SHARMA ✱ NITIN SHARMA ✱ NITIN SHARMA ✱ NITIN SHARMA ✱
          </motion.div>

          {/* Second scrolling text for seamless loop */}
          <motion.div
            animate={{ x: ["100%", "0%"] }}
            transition={{
              duration: 75,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
              repeatType: "loop",
            }}
            className="absolute whitespace-nowrap text-8xl lg:text-9xl font-black text-gray-500/50 select-none flex-shrink-0"
            style={{ minWidth: "200%" }}
          >
            NITIN SHARMA ✱ NITIN SHARMA ✱ NITIN SHARMA ✱ NITIN SHARMA ✱ NITIN
            SHARMA ✱ NITIN SHARMA ✱ NITIN SHARMA ✱ NITIN SHARMA ✱
          </motion.div>
        </div>
      </motion.div>

      {/* Images Container - Fixed position for better control */}
      <div className="fixed inset-0 z-[2] pointer-events-none">
        <div className="h-screen flex items-center justify-center">
          <div className="relative w-96 h-96">
            {/* Image 1 */}
            <motion.div
              style={{
                opacity: image1Opacity,
                scale: image1Scale,
                rotate: image1Rotate,
              }}
              className="absolute inset-0 w-full h-full"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://github.com/ignitinsharma/projects-images/blob/main/my-images/myimg2.jpg?raw=true"
                  alt="Development workspace"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent" />
              </div>
            </motion.div>

            {/* Image 2 */}
            <motion.div
              style={{
                opacity: image2Opacity,
                scale: image2Scale,
                rotate: image2Rotate,
              }}
              className="absolute inset-0 w-full h-full"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1536148935331-408321065b18?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Coding session"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent" />
              </div>
            </motion.div>

            {/* Image 3 */}
            <motion.div
              style={{
                opacity: image3Opacity,
                scale: image3Scale,
                rotate: image3Rotate,
              }}
              className="absolute inset-0 w-full h-full"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://github.com/ignitinsharma/projects-images/blob/main/my-images/myimg3.jpg?raw=true"
                  alt="Project collaboration"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent" />
              </div>
            </motion.div>

            {/* Glow effect behind images */}
            <motion.div
              style={{
                opacity: useTransform(
                  scrollYProgress,
                  [0.1, 0.2, 0.8, 0.9],
                  [0, 0.3, 0.3, 0]
                ),
              }}
              className="absolute inset-0 bg-green-400/20 rounded-full blur-3xl scale-150"
            />
          </div>

          {/* Scroll indicator dots */}
          <div className="absolute bottom-8 right-8 flex flex-col gap-2">
            <motion.div
              style={{
                opacity: useTransform(
                  scrollYProgress,
                  [0.1, 0.2, 0.35, 0.45],
                  [1, 1, 0.3, 0]
                ),
                scale: useTransform(
                  scrollYProgress,
                  [0.1, 0.2, 0.35, 0.45],
                  [1.2, 1, 0.8, 0.6]
                ),
              }}
              className="w-3 h-3 bg-green-400 rounded-full"
            />
            <motion.div
              style={{
                opacity: useTransform(
                  scrollYProgress,
                  [0.35, 0.45, 0.6, 0.7],
                  [0, 1, 1, 0.3]
                ),
                scale: useTransform(
                  scrollYProgress,
                  [0.35, 0.45, 0.6, 0.7],
                  [0.6, 1, 1.2, 0.8]
                ),
              }}
              className="w-3 h-3 bg-green-400 rounded-full"
            />
            <motion.div
              style={{
                opacity: useTransform(
                  scrollYProgress,
                  [0.6, 0.7, 0.85, 0.95],
                  [0, 1, 1, 0.3]
                ),
                scale: useTransform(
                  scrollYProgress,
                  [0.6, 0.7, 0.85, 0.95],
                  [0.6, 1, 1.2, 0.8]
                ),
              }}
              className="w-3 h-3 bg-green-400 rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
