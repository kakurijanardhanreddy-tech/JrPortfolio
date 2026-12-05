"use client";

import { useRef } from "react";
import { useScroll } from "motion/react";
import { t } from "@i18n";
import { PROJECTS, SECTIONS } from "@constants";
import { SectionHeading } from "@components";
import ProjectCard from "./ProjectCard";

export default function Work() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section id={SECTIONS.WORK} className="py-24 md:py-40">
      <div className="container-page">
        <SectionHeading
          index="02"
          label={t.work.label}
          title={t.work.title}
          titleAccent={t.work.titleAccent}
          subtitle={t.work.subtitle}
        />

        <div ref={stackRef} className="flex flex-col gap-6 md:gap-0">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} total={PROJECTS.length} progress={scrollYProgress} />
          ))}
        </div>

      </div>
    </section>
  );
}
