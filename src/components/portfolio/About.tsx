import { education, interests, profile } from "@/content/portfolio";

import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About me"
      title={
        <>
          Curious about how systems work, <em className="text-primary">and how they break.</em>
        </>
      }
    >
      <Reveal>
        <p className="font-display text-2xl leading-snug text-pretty md:text-[1.7rem]">
          {profile.intro}
        </p>
        <p className="mt-6 max-w-2xl leading-relaxed text-pretty text-muted-foreground">
          I am pursuing a {education.degree} with a specialisation in {education.specialisation} at{" "}
          {education.college}, as part of the {education.batch} batch. Alongside my coursework, I
          am learning full stack web development and exploring digital forensics.
        </p>
      </Reveal>

      <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
        {interests.map((interest, index) => (
          <li key={interest.title} className="bg-card">
            <Reveal delay={index * 90} className="h-full p-6">
              <p className="font-display text-sm text-primary italic">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-xl">{interest.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{interest.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
