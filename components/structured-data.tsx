import { achievements } from "@/lib/content/milestones"
import { experiences } from "@/lib/content/experience"
import { profile } from "@/lib/content/profile"
import { siteUrl } from "@/lib/content/site"
import { stack } from "@/lib/content/stack"

/**
 * Rendered on the server so crawlers see the graph in the initial HTML.
 * Everything here is derived from the same content the page renders.
 */
export default function StructuredData() {
  const currentEmployers = experiences
    .filter((experience) => experience.isCurrent)
    .map((experience) => ({
      "@type": "Organization",
      name: experience.company,
      url: experience.website,
    }))

  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    alternateName: profile.handle,
    jobTitle: profile.title,
    description:
      "Full-stack developer with ~3 years of experience in React, Next.js and Node.js. Currently freelancing and building Hiretivo, an AI resume tailoring tool.",
    url: siteUrl,
    image: `${siteUrl}${profile.avatar}`,
    email: `mailto:${profile.email}`,
    nationality: "Indian",
    address: {
      "@type": "PostalAddress",
      addressCountry: "India",
      addressRegion: "Madhya Pradesh",
      addressLocality: "Indore",
    },
     sameAs: [
      "https://linkedin.com/in/ignitinsharma",
      "https://github.com/ignitinsharma",
      "https://x.com/iamanitinsharma",
    ],
    knowsAbout: stack.flatMap((category) =>
      category.skills.map((skill) => skill.title)
    ),
    // Dropped entirely between roles rather than emitted as an empty list.
    ...(currentEmployers.length ? { worksFor: currentEmployers } : {}),
    award: achievements.map((item) => ({
      "@type": "Award",
      name: item.title,
      description: item.description,
    })),
  }

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${profile.name} Portfolio`,
        description:
          "Portfolio, projects and experience of Nitin Sharma - Full Stack Developer · Building Hiretivo.",
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}
