"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@theme";
import { t } from "@i18n";
import { CERTIFICATIONS, SECTIONS, SKILL_GROUPS } from "@constants";
import { LuAward } from "react-icons/lu";
import { Reveal, SectionHeading, SpotlightCard } from "@components";
import { pad } from "@utils";

export default function Skills() {
  return (
    <section id={SECTIONS.SKILLS} className="py-24 md:py-40">
      <div className="container-page">
        <SectionHeading index="04" label={t.skills.label} title={t.skills.title} titleAccent={t.skills.titleAccent} />

        <div className="border-b border-border">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid gap-5 border-t border-border py-8 md:grid-cols-[240px_1fr] md:gap-10"
            >
              <motion.h3
                variants={{ hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT } } }}
                className="flex items-baseline gap-3 text-xl font-medium tracking-tight"
              >
                <span className="font-mono text-xs text-subtle">{pad(i + 1)}</span>
                {group.title}
              </motion.h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill, j) => (
                  <motion.li
                    key={skill}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0, transition: { delay: 0.1 + j * 0.035, duration: 0.5, ease: EASE_OUT } },
                    }}
                    className="cursor-default rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-fg"
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="mt-20 mb-6 font-mono text-xs uppercase tracking-[0.2em] text-subtle">{t.skills.certLabel}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, i) => (
            <Reveal key={cert.title} delay={0.08 * i}>
              <SpotlightCard className="h-full">
                <div className="flex h-full flex-col p-6">
                  <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface-2 text-accent-text">
                    <LuAward className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-medium leading-snug tracking-tight">{cert.title}</h3>
                  <p className="mt-auto pt-4 font-mono text-xs text-subtle">{cert.issuer}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
