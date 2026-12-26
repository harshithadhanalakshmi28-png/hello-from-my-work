import { ArrowUpRight } from "lucide-react";

import { profile } from "@/content/portfolio";

import { ContactForm } from "./ContactForm";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const links = [
  { label: "GitHub", href: profile.githubUrl, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedinUrl, Icon: LinkedinIcon },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index="06"
      label="Contact"
      title={
        <>
          Let&rsquo;s <em className="text-primary">get in touch.</em>
        </>
      }
      intro="Leave a message here, or find me on GitHub and LinkedIn."
    >
      <Reveal>
        <div className="rounded-2xl border border-border bg-card p-7 md:p-10">
          <ContactForm />
        </div>
      </Reveal>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {links.map(({ label, href, Icon }, index) => (
          <li key={label}>
            <Reveal delay={index * 90}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border p-5 transition-all duration-300 hover:border-primary/50 hover:bg-card hover:shadow-soft"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg">{label}</span>
                  <span className="block truncate text-sm text-muted-foreground">
                    {href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
