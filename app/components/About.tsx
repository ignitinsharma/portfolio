"use client";

import { motion } from "framer-motion";

export default function About() {
  const skills = {
    frontend: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Next.js",
      "Redux",
      "MobX",
      "TailwindCSS",
      "Chakra-UI",
      "Mobx",
      "Mantine",
      "Shadcn",
    ],
    backend: [
      "Node.js",
      "Express.js",
      "NestJS",
      "MongoDB",
      "Mongoose",
      "Google Vertex AI",
      "OpenAI API",
    ],
    tools: ["Git", "GitHub", "Postman", "Docker", "AWS", "Vercel", "Netlify"],
  };

  const stats = [
    { number: "2+", label: "Years in Experience" },
    { number: "5+", label: "Clients" },
    { number: "15+", label: "Completed Projects" },
  ];

  return (
    <section
      id="about"
      className="py-20"
      style={{ backgroundColor: "#181616" }}
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Left - Skills */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-green-400 text-sm font-mono mb-8">// Skills</p>

              <div className="space-y-8">
                {Object.entries(skills).map(([category, skillList], index) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="space-y-4"
                  >
                    <div className="flex items-center space-x-4">
                      <h3 className="text-lg font-semibold capitalize text-white">
                        {category === "backend"
                          ? "Server-side & AI development"
                          : category === "tools"
                          ? "Development Tools & Platforms"
                          : "Frontend Technologies"}
                      </h3>
                      <div className="flex-1 h-px bg-gray-700" />
                      <span className="text-green-400 font-mono text-sm">
                        {"</>"}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {skillList.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-md border border-gray-700 font-normal"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-8"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-green-400 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400 font-normal">
                    {stat.label}
                  </div>
                  <div className="h-px bg-gray-700 mt-4" />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - About Text - Vertically Centered */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8 flex flex-col justify-center"
          >
            <p className="text-lg text-gray-300 leading-relaxed font-normal">
              I thrive on solving real-world problems, turning ideas into clean,
              maintainable code, and learning through experimentation.{" "}
              {"You'll"} find me building side projects, diving into new tech
              stacks, or simply exploring {"what's"} next in the world of web
              development and AI integration.
            </p>

            <motion.a
              href="https://drive.google.com/file/d/1rzydD2R905DRz60E6Mx6ukZKEWTkGsEE/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-400 text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-green-300 transition-colors self-start relative z-[10]"
            >
              My Resume
            </motion.a>

            {/* Green dot indicator */}
            <div className="w-4 h-4 bg-green-400 rounded-full self-end"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
