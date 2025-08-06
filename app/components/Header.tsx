"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const menuItems = [
    { name: "HOME", href: "#home" },
    { name: "ABOUT", href: "#about" },
    { name: "EXPERIENCE", href: "#experience" },
    { name: "WORKS", href: "#projects" },
    {
      name: "HIRE ME",
      href: "mailto:ignitinsharma@outlook.com?subject=Project Inquiry&body=Hi Nitin, I'd like to discuss a project with you.",
    },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled ? "backdrop-blur-sm" : "bg-transparent"
      }`}
      style={{ backgroundColor: scrolled ? "#181616" : "transparent" }}
    >
      <div className="container mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl font-bold"
          >
            NITIN SHARMA
          </motion.div>

          {/* Desktop Menu - Only show on large screens */}
          <nav className="hidden lg:flex space-x-8">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="text-sm font-medium hover:text-green-400 transition-colors font-normal"
                target={item.href.startsWith("mailto:") ? "_self" : undefined}
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* Mobile Menu Button - Show on medium and small screens */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden bg-black/10 backdrop-blur-sm rounded-full p-3 border border-white/20 flex items-center space-x-2"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            <span className="text-sm font-normal">Menu</span>
          </motion.button>
        </div>

        {/* Mobile Menu - Show on medium and small screens */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-6 space-y-4 pb-4"
          >
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-medium hover:text-green-400 transition-colors font-normal py-2"
                target={item.href.startsWith("mailto:") ? "_self" : undefined}
              >
                {item.name}
              </a>
            ))}
          </motion.nav>
        )}
      </div>
    </motion.header>
  )
}
