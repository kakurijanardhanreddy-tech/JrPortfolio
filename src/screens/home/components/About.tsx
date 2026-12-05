
"use client";

import { LuGraduationCap } from "react-icons/lu";
import { t } from "@i18n";
import { SECTIONS } from "@constants";
import { PROFILE } from "../../../content/site";
import { useLocalTime } from "@hooks";
import { Reveal, SectionHeading } from "@components";

export default function About() {
  const time = useLocalTime(PROFILE.timeZone);

  const facts = Object.entries(t.about.facts)
    .filter(([key]) => key !== "location")
    .map(([key, fact]) => ({
      key,
      label: fact.label,
      value:
        key === "timezone"
          ? time
            ? `${time} ${PROFILE.timeZoneLabel}`
            : PROFILE.timeZoneLabel
          : fact.value,
    }));

  return (
    <section id={SECTIONS.ABOUT} className="py-24 md:py-32">
      <div className="container-page">
        <div className="mx-auto max-w-5xl">

          <SectionHeading
            index="01"
            label={t.about.label}
            title={t.about.title}
            titleAccent={t.about.titleAccent}
            className="mb-8 md:mb-12"
          />

          <div className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
            {t.about.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted">
              <p className="flex items-center gap-2">
                <LuGraduationCap className="size-5 text-accent-text" />
                {PROFILE.degreeFull}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.key} className="bg-bg p-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 font-medium">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
