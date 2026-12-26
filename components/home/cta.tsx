import Link from "next/link"

import { sectionIds } from "@/lib/content/site"
import styles from "./expertise.module.css"

export function CTA() {
  return (
    <div
      id={sectionIds.contact}
      className="border-foreground/80 mx-5 flex flex-col items-start justify-between gap-2 border-t pt-5 pb-8 sm:flex-row sm:items-center"
    >
      <p className={`${styles.invitation} text-sm font-medium md:text-base`}>
        Have a role <em>in mind?</em>
      </p>
      <Link
        href="/contact"
        className="group focus-visible:ring-ring inline-flex min-h-11 items-center text-base leading-relaxed font-normal text-neutral-950 focus-visible:ring-2 dark:text-neutral-100"
      >
        <span className="inline-flex items-center gap-1">
          <span className="underline underline-offset-2">Book a free call</span>
          <svg aria-hidden viewBox="0 0 16 16" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
            <path d="M2 14 14 2M3 2h11v11" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </span>
      </Link>
    </div>
  )
}

export default CTA
