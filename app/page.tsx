import { HatchRule } from "@/components/layout/rules"
import { Hero } from "@/components/home/hero"
import { About } from "@/components/home/about"
import { Connect } from "@/components/home/connect"
import { ExperienceSection } from "@/components/home/experience"
import { ProjectsSection } from "@/components/home/projects-section"
import { Stack } from "@/components/home/stack"
import { GitHubActivity } from "@/components/home/github-activity"
import { Achievements } from "@/components/home/milestones"
import { Expertise } from "@/components/home/expertise"
import { CTA } from "@/components/home/cta"

export default function HomePage() {
  return (
    <main>
      <Hero />

      <HatchRule />
      <About />

      <HatchRule />
      <Connect />

      <HatchRule />
      <ExperienceSection />

      <HatchRule />
      <GitHubActivity />

      <HatchRule />
      <ProjectsSection />

      <HatchRule />
      <Stack />

      <HatchRule />
      <Achievements />

      <HatchRule />
      <Expertise />
      <CTA />
    </main>
  )
}
