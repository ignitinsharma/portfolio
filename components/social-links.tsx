import { Github, Mail, Linkedin } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/ignitinsharma/",
  },
  {
    name: "X",
    icon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    href: "https://x.com/nitinbatman_",
  },
  {
    name: "Gmail",
    icon: Mail,
    href: "mailto:ignitinsharma@outlook.com",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/ignitinsharma/",
  },
];

export function SocialLinks() {
  return (
    <div className="space-y-3 md:space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-bold text-foreground">LINKS.</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {socialLinks.map((link) => {
          const IconComponent = link.icon;
          return (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 border border-gray-800/50 rounded-lg hover:bg-gray-800/30 transition-colors cursor-pointer"
              style={{ backgroundColor: "#110f0f" }}
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <IconComponent />
              </div>
              <span className="text-sm font-medium text-foreground">
                {link.name}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
