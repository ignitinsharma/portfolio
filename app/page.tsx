"use client";

import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ScrollingSection from "./components/ScrollingSection";
import Services from "./components/Services";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Process from "./components/Process";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  useEffect(() => {
    // Enhanced smooth scrolling
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href")?.substring(1);
        const target = document.getElementById(targetId || "");

        if (target) {
          const offsetTop = target.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      });
    });

    // Add smooth scroll momentum for better feel
    let isScrolling = false;
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      if (!isScrolling) {
        document.body.style.scrollBehavior = "smooth";
        isScrolling = true;
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
      }, 150);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <main
      className="min-h-screen smooth-scroll relative"
      style={{ backgroundColor: "#181616" }}
    >
      <Header />
      <Hero />
      <ScrollingSection />
      <div className="relative z-[5]">
        <Services />
        <About />
        <Experience />
        <Projects />
        <Process />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}
