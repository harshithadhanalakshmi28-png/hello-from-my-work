import { ArrowDown } from "lucide-react";

import { education, profile } from "@/content/portfolio";

import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./Reveal";
import { buttonOutline, buttonPrimary } from "./styles";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-primary uppercase">
              <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
              Portfolio · Batch {education.batch}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-tight sm:text-7xl lg:text-[6.5rem]">
              {profile.nameStem}
              <span className="text-primary">.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <ul className="mt-7 flex flex-wrap gap-x-3 gap-y-1 font-display text-xl text-foreground/85 italic md:text-2xl">
              {profile.roles.map((role, index) => (
                <li key={role} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span className="size-1 rounded-full bg-primary" aria-hidden="true" />
                  ) : null}
                  {role}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {profile.intro}
            </p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className={buttonPrimary}>
                <GithubIcon className="size-4" />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonOutline}
              >
                <LinkedinIcon className="size-4" />
                LinkedIn
              </a>
              <a
                href="#projects"
                className="group ml-1 inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-foreground underline decoration-primary/40 underline-offset-8 transition-colors hover:text-primary"
              >
                See my projects
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-1" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-xs sm:max-w-sm">
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="animate-slow-spin absolute -top-10 -right-8 size-32 text-primary/70 sm:-right-12 sm:size-36"
            >
              <defs>
                <path id="hero-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text className="fill-current font-sans text-[12px] tracking-[0.2em] uppercase">
                <textPath href="#hero-ring">
                  Cybersecurity · Digital Forensics · Full Stack ·
                </textPath>
              </text>
            </svg>

            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-t-full border border-border bg-arch shadow-soft">
              <span
                aria-hidden="true"
                className="absolute inset-4 rounded-t-full border border-primary/20"
              />
              <span
                role="img"
                aria-label={`${profile.name}'s initial`}
                className="font-display text-[11rem] leading-none text-primary italic sm:text-[13rem]"
              >
                H
              </span>
            </div>

            <div className="mt-5 flex items-start justify-between gap-6 border-t border-foreground/15 pt-4 text-sm">
              <p className="text-muted-foreground">
                {education.degree}
                <span className="block text-foreground">{education.specialisation}</span>
              </p>
              <p className="shrink-0 text-right text-muted-foreground">
                Batch
                <span className="block text-foreground">{education.batch}</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
