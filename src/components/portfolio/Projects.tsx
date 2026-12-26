import { ArrowUpRight } from "lucide-react";

import { profile, projects, type Project } from "@/content/portfolio";

import { GithubIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { placeholderChip } from "./styles";

function ProjectLink({ href, label, pending }: { href: string | null; label: string; pending: string }) {
  if (!href) {
    return <span className="text-sm text-muted-foreground/80">{pending}</span>;
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary"
    >
      {label}
      <ArrowUpRight className="size-4" />
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-soft">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm text-primary italic">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          aria-hidden="true"
          className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <h3 className="mt-8 font-display text-2xl leading-tight text-balance">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {project.description ?? "Project description to be added."}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tags.length > 0 ? (
          project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
            >
              {tag}
            </li>
          ))
        ) : (
          <li className={placeholderChip}>Technologies to be added</li>
        )}
      </ul>

      <div className="mt-auto pt-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-5">
          <ProjectLink href={project.githubUrl} label="GitHub" pending="GitHub link to be added" />
          <ProjectLink href={project.liveUrl} label="Live demo" pending="Live demo to be added" />
        </div>
      </div>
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
      intro="Projects from my full stack training. Repository links, live demos and details are being added to each one."
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.title}>
            <Reveal delay={(index % 3) * 90} className="h-full">
              <ProjectCard project={project} index={index} />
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
