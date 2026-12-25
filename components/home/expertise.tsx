"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"

import { expertise, type ExpertiseItem } from "@/lib/content/expertise"
import { profile } from "@/lib/content/profile"
import { Illustration, Signature } from "./expertise-art"
import styles from "./expertise.module.css"

export function Expertise() {
  const [active, setActive] = useState(expertise[0].id)
  const section = useRef<HTMLElement>(null)
  const entered = useInView(section, { once: true })
  const hover = useRef<number | undefined>(undefined)
  const lockedUntil = useRef(0)

  function cancelHover() {
    window.clearTimeout(hover.current)
    hover.current = undefined
  }

  useEffect(() => cancelHover, [])

  function open(id: ExpertiseItem["id"]) {
    cancelHover()
    if (id === active) return
    lockedUntil.current = performance.now() + 410
    setActive(id)
  }

  return (
    <section ref={section} aria-label="Areas of focus" className={styles.section}>
      <figure className={styles.figure}>
        <div className={styles.print}>
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={971}
            height={888}
            className="aspect-[4/5] w-full rounded-[1px] object-cover object-[62%_center]"
          />
        </div>
        <Signature className={styles.signature} entered={entered} />
      </figure>

      <div className={styles.accordion} onPointerLeave={cancelHover}>
        {expertise.map(({ id, title, before, highlight, after }) => {
          const expanded = id === active
          const panel = `expertise-${id}`
          return (
            <div key={id} className={styles.item} data-open={expanded}>
              <h3>
                <button
                  type="button"
                  id={`${panel}-trigger`}
                  aria-expanded={expanded}
                  aria-controls={panel}
                  aria-disabled={expanded}
                  className={styles.trigger}
                  onClick={() => open(id)}
                  onPointerLeave={cancelHover}
                  onPointerCancel={cancelHover}
                  onPointerDown={cancelHover}
                  onKeyDown={cancelHover}
                  onPointerMove={(event) => {
                    // Layout changes alone can fire pointerenter under a stationary mouse.
                    if (
                      expanded || event.pointerType !== "mouse" || event.buttons ||
                      hover.current !== undefined || performance.now() < lockedUntil.current ||
                      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
                    ) return
                    hover.current = window.setTimeout(() => open(id), 125)
                  }}
                >
                  {title}
                  <svg aria-hidden viewBox="0 0 18 18" className="size-4 shrink-0" stroke="currentColor" strokeWidth="1.2">
                    <path d="M2 9h14" />
                    <path className={styles.vertical} d="M9 2v14" />
                  </svg>
                </button>
              </h3>
              <div
                id={panel}
                role="region"
                aria-labelledby={`${panel}-trigger`}
                aria-hidden={!expanded}
                className={styles.panel}
              >
                <div className="overflow-hidden">
                  <div className={styles.detail}>
                    <p>
                      {before}
                      <strong className="relative inline-block">
                        {highlight}
                        <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className={styles.underline}>
                          <path pathLength="1" d="M1 6Q42 -1 99 4M10 9Q51 4 89 7" />
                        </svg>
                      </strong>
                      {after}
                    </p>
                    <Illustration id={id} />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
