import { certificationsNote } from "@/content/portfolio";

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
      <Reveal>
        <p className="rounded-2xl bg-secondary p-8 font-display text-2xl leading-snug text-balance text-secondary-foreground md:p-10 md:text-3xl">
          {certificationsNote}
        </p>
      </Reveal>
    </Section>
  );
}
