import { skillGroups } from "@/content/portfolio";

import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      label="Technical skills"
      title={
        <>
          Tools I am <em className="text-primary">learning with.</em>
        </>
      }
      intro="These are the technologies I have learned and practised through coursework and training projects. I am still a student, and still building depth in each of them."
    >
      <dl className="border-t border-border">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 70}>
            <div className="grid gap-3 border-b border-border py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center">
              <dt className="font-display text-xl">{group.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-card px-4 py-1.5 text-sm transition-colors duration-300 hover:border-primary hover:bg-accent hover:text-accent-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
