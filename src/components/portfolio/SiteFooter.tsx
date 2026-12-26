import { ArrowUp } from "lucide-react";

import { navLinks, profile } from "@/content/portfolio";

import { GithubIcon, LinkedinIcon } from "./icons";

const socials = [
  { label: "GitHub", href: profile.githubUrl, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedinUrl, Icon: LinkedinIcon },
];

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p className="font-display text-4xl md:text-5xl">
              {profile.nameStem}
              <span className="text-primary-soft">.</span>
            </p>
            <p className="mt-3 max-w-md text-sm text-background/70">{profile.roles.join(" · ")}</p>
          </div>
          <ul className="flex items-center gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full border border-background/25 transition-all duration-300 hover:-translate-y-0.5 hover:border-background hover:bg-background hover:text-foreground"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-background/15 pt-6 text-sm text-background/70 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-background">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-between gap-6">
            <p>
              © {new Date().getFullYear()} {profile.name}
            </p>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-background"
            >
              Back to top
              <ArrowUp className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
