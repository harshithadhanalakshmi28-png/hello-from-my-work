import { ArrowUpRight, Award, Plus } from "lucide-react";

import { certificates } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Certifications() {
  return (
    <Section
      id="certifications"
      index="05"
      label="Certifications & achievements"
      title={
        <>
          Training and <em className="text-primary">milestones.</em>
        </>
      }
    >
      <ul className="grid gap-5">
        {certificates.map((certificate, index) => (
          <li key={certificate.title}>
            <Reveal delay={index * 90}>
              <article
                className={cn(
                  "grid gap-5 rounded-2xl border p-7 transition-shadow duration-500 sm:grid-cols-[auto_minmax(0,1fr)]",
                  certificate.placeholder
                    ? "border-dashed border-foreground/25"
                    : "border-border bg-card hover:shadow-soft",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-12 items-center justify-center rounded-full",
                    certificate.placeholder
                      ? "border border-dashed border-foreground/25 text-muted-foreground"
                      : "bg-accent text-accent-foreground",
                  )}
                >
                  {certificate.placeholder ? (
                    <Plus className="size-5" />
                  ) : (
                    <Award className="size-5" />
                  )}
                </span>
                <div className="min-w-0">
                  <h3
                    className={cn(
                      "font-display text-xl leading-snug text-balance md:text-2xl",
                      certificate.placeholder && "text-muted-foreground",
                    )}
                  >
                    {certificate.placeholder
                      ? "More certificates to be added"
                      : certificate.title}
                  </h3>
                  {certificate.placeholder ? null : (
                    <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-3">
                      <div>
                        <dt className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                          Issued by
                        </dt>
                        <dd className="mt-1">{certificate.issuer ?? "To be added"}</dd>
                      </div>
                      <div>
                        <dt className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                          Date
                        </dt>
                        <dd className="mt-1">{certificate.date ?? "To be added"}</dd>
                      </div>
                      <div>
                        <dt className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                          Certificate
                        </dt>
                        <dd className="mt-1">
                          {certificate.credentialUrl ? (
                            <a
                              href={certificate.credentialUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 underline decoration-primary/40 underline-offset-4 hover:text-primary"
                            >
                              View
                              <ArrowUpRight className="size-4" />
                            </a>
                          ) : (
                            "Link to be added"
                          )}
                        </dd>
                      </div>
                    </dl>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
