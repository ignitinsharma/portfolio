"use client"

import { useEffect, useState } from "react"

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [cursorVariant, setCursorVariant] = useState("default")
  const [isProjectHover, setIsProjectHover] = useState(false)

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    const mouseEnter = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.closest("[data-project-card]")) {
        setIsProjectHover(true)
        setCursorVariant("project")
      } else {
        setIsProjectHover(false)
        setCursorVariant("hover")
      }
    }

    const mouseLeave = () => {
      setIsProjectHover(false)
      setCursorVariant("default")
    }

    window.addEventListener("mousemove", mouseMove)

    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll("a, button, [role='button']")
    const projectCards = document.querySelectorAll("[data-project-card]")

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", mouseEnter)
      el.addEventListener("mouseleave", mouseLeave)
    })

    projectCards.forEach((el) => {
      el.addEventListener("mouseenter", mouseEnter)
      el.addEventListener("mouseleave", mouseLeave)
    })

    return () => {
      window.removeEventListener("mousemove", mouseMove)
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", mouseEnter)
        el.removeEventListener("mouseleave", mouseLeave)
      })
      projectCards.forEach((el) => {
        el.removeEventListener("mouseenter", mouseEnter)
        el.removeEventListener("mouseleave", mouseLeave)
      })
    }
  }, [])

  const variants = {
    default: {
      x: mousePosition.x - 10,
      y: mousePosition.y - 10,
      scale: 1,
      opacity: isProjectHover ? 0 : 1,
    },
    hover: {
      x: mousePosition.x - 15,
      y: mousePosition.y - 15,
      scale: 1.5,
      opacity: isProjectHover ? 0 : 1,
    },
    project: {
      x: mousePosition.x - 32,
      y: mousePosition.y - 32,
      scale: 1,
      opacity: 0, // Hide default cursor when project cursor is active
    },
  }

  return (
    <>
      <div
        className="custom-cursor"
        style={{
          transform: `translate(${variants[cursorVariant as keyof typeof variants].x}px, ${
            variants[cursorVariant as keyof typeof variants].y
          }px) scale(${variants[cursorVariant as keyof typeof variants].scale})`,
          opacity: variants[cursorVariant as keyof typeof variants].opacity,
        }}
      />
      <div
        className="custom-cursor-follower"
        style={{
          transform: `translate(${mousePosition.x - 4}px, ${mousePosition.y - 4}px)`,
          opacity: isProjectHover ? 0 : 1,
        }}
      />
    </>
  )
}
