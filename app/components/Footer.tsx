"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const quickLinks = [
    { name: "HOME", href: "#home" },
    { name: "ABOUT", href: "#about" },
    { name: "WORKS", href: "#projects" },
    {
      name: "HIRE ME",
      href: "mailto:ignitinsharma@outlook.com?subject=Project Inquiry&body=Hi Nitin, I'd like to discuss a project with you.",
    },
  ];

  const socialLinks = [
    { name: "GITHUB", href: "https://github.com/ignitinsharma/" },
    { name: "LINKEDIN", href: "https://www.linkedin.com/in/ignitinsharma/" },
    { name: "X (TWITTER)", href: "https://x.com/nitinbatman_" },
  ];

  return (
    <footer
      className="py-20 relative overflow-hidden"
      style={{ backgroundColor: "#181616" }}
    >
      {/* Background with same gradient as CTA */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-900/30 via-[#181616] to-[#181616]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-green-400 font-normal mb-8 text-lg tracking-wide">
              Quick links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white hover:text-green-400 transition-colors duration-300 text-lg font-normal tracking-wide"
                    target={
                      link.href.startsWith("mailto:") ? "_self" : undefined
                    }
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <h3 className="text-green-400 font-normal mb-8 text-lg tracking-wide">
              Social Link
            </h3>
            <ul className="space-y-4">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-green-400 transition-colors duration-300 text-lg font-normal tracking-wide"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Green dot indicator */}
            <div className="absolute -right-8 top-1/2 w-4 h-4 bg-green-400 rounded-full"></div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
