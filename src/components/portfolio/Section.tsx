import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  /** Stack the heading above full-width content instead of beside it. */
  stacked?: boolean;
};

export function Section({ id, index, label, title, intro, children, stacked }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div
          className={cn(
            "border-t border-border py-20 md:py-28",
            !stacked && "grid gap-10 lg:grid-cols-12 lg:gap-12",
          )}
        >
          <Reveal className={cn(stacked ? "mb-12 max-w-2xl md:mb-16" : "lg:col-span-4")}>
            <p className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-primary uppercase">
              <span className="font-display text-base tracking-normal italic">{index}</span>
              <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
              {label}
            </p>
            <h2
              id={`${id}-title`}
              className="mt-5 font-display text-4xl leading-[1.1] text-balance md:text-5xl"
            >
              {title}
            </h2>
            {intro ? (
              <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">{intro}</p>
            ) : null}
          </Reveal>
          <div className={cn(!stacked && "lg:col-span-8")}>{children}</div>
        </div>
      </div>
    </section>
  );
}
