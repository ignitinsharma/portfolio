import { TechStackSidebar } from "@/components/tech-stack-sidebar"
import { ProfileHeader } from "@/components/profile-header"
import { DailyToolStack } from "@/components/daily-tool-stack"
import { ProjectsSection } from "@/components/projects-section"
import { SocialLinks } from "@/components/social-links"
import { ExperienceSection } from "@/components/experience-section"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-4 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 max-w-7xl mx-auto lg:h-screen lg:overflow-hidden">
          {/* Tech Stack Sidebar - Fixed on desktop */}
          <div className="md:col-span-1 lg:col-span-3 order-3 md:order-1 lg:overflow-y-auto lg:h-full">
            <TechStackSidebar />
          </div>

          {/* Main Content - Scrollable on desktop */}
          <div className="md:col-span-2 lg:col-span-6 space-y-6 lg:space-y-8 order-1 md:order-2 lg:overflow-y-auto lg:h-full lg:pr-2">
            <ProfileHeader />
            <DailyToolStack />
            <ExperienceSection />
          </div>

          {/* Right Sidebar - Fixed on desktop */}
          <div className="md:col-span-1 lg:col-span-3 space-y-6 lg:space-y-8 order-2 md:order-3 lg:overflow-y-auto lg:h-full">
            <SocialLinks />
            <ProjectsSection />
            <CTASection />
          </div>
        </div>
      </div>
    </div>
  )
}
