import { ArrowUpRight } from "lucide-react";

import { profile, projects, type Project } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { GithubIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

function ProjectLink({ href, label, primary }: { href: string; label: string; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5",
        primary
          ? "bg-primary text-primary-foreground hover:shadow-soft"
          : "border border-foreground/25 text-foreground hover:border-primary hover:text-primary",
      )}
    >
      {label}
      <ArrowUpRight className="size-4" />
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.githubUrl ?? project.liveUrl);
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-soft">
      <p className="self-start rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-[0.14em] text-secondary-foreground uppercase">
        {project.stage}
      </p>

      <h3 className="mt-6 font-display text-2xl leading-tight text-balance">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

      {project.tags.length > 0 ? (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      {hasLinks ? (
        <div className="mt-auto pt-8">
          <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
            {project.githubUrl ? (
              <ProjectLink href={project.githubUrl} label="View on GitHub" />
            ) : null}
            {project.liveUrl ? <ProjectLink href={project.liveUrl} label="Live demo" primary /> : null}
          </div>
        </div>
      ) : null}
    </article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      label="Projects"
      stacked
      title={
        <>
          Things I have <em className="text-primary">built.</em>
        </>
      }
      intro="Three milestone projects and a capstone from the She Builds programme."
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.title}>
            <Reveal delay={(index % 2) * 90} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-10">
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium underline decoration-primary/40 underline-offset-8 transition-colors hover:text-primary"
        >
          <GithubIcon className="size-4" />
          Browse my GitHub profile
          <ArrowUpRight className="size-4" />
        </a>
      </Reveal>
    </Section>
  );
}
