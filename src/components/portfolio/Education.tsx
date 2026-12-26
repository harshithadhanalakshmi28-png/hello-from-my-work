import { education } from "@/content/portfolio";

import { Reveal } from "./Reveal";
import { Section } from "./Section";

const details = [
  { label: "Degree", value: `${education.degree} – ${education.specialisation}` },
  { label: "College", value: education.college },
  { label: "Department", value: education.department },
  { label: "Batch", value: education.batch },
];

export function Education() {
  return (
    <Section
      id="education"
      index="02"
      label="Education"
      title={
        <>
          Where I am <em className="text-primary">studying.</em>
        </>
      }
    >
      <Reveal>
        <article className="rounded-2xl border border-border bg-card p-7 transition-shadow duration-500 hover:shadow-soft md:p-10">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
            <div className="min-w-0">
              <h3 className="font-display text-2xl leading-tight md:text-3xl">
                {education.college}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {education.degree} – {education.specialisation}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
              {education.batch}
            </span>
          </div>
          <dl className="mt-8 grid gap-x-10 border-t border-border sm:grid-cols-2">
            {details.map((detail) => (
              <div key={detail.label} className="border-b border-border py-4">
                <dt className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  {detail.label}
                </dt>
                <dd className="mt-1.5">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </Reveal>
    </Section>
  );
}
