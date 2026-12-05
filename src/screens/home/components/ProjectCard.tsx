"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { LuArrowUpRight, LuBot, LuCheck, LuCode, LuLibrary, LuUser } from "react-icons/lu";
import type { Project } from "@constants";
import { useMediaQuery } from "@hooks";
import { pad } from "@utils";

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function Dots() {
  return (
    <>
      <span className="size-2.5 rounded-full bg-border-strong" />
      <span className="size-2.5 rounded-full bg-border-strong" />
      <span className="size-2.5 rounded-full bg-border-strong" />
    </>
  );
}

/** Illustrative preview of what each project does (no screenshots are claimed). */
function ProjectVisual({ project }: { project: Project }) {
  const { visual } = project;
  return (
    <div
      className="relative block self-center overflow-hidden rounded-2xl border border-border bg-surface-2"
      role="img"
      aria-label={`${project.title} — illustrative preview`}
    >
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <Dots />
        <span className="ml-3 truncate font-mono text-[11px] text-subtle">{visual.title}</span>
      </div>
      <div
        className="relative flex aspect-[16/10] flex-col justify-center gap-3 p-5 sm:p-8"
        style={{ background: `radial-gradient(ellipse at 80% 0%, ${project.accent}26, transparent 60%)` }}
      >
        {visual.type === "menu" ? (
          <>
            <p className="flex items-center gap-2 font-mono text-xs text-subtle sm:text-sm">
              <LuLibrary className="size-4" style={{ color: project.accent }} aria-hidden /> {visual.heading}
            </p>
            <ul className="space-y-2 font-mono text-xs sm:text-sm">
              {visual.items.map((item, i) => (
                <li key={item} className="flex gap-3 rounded-lg border border-border bg-surface px-3 py-2">
                  <span style={{ color: project.accent }}>{i + 1}.</span>
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : visual.type === "chat" ? (
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="ml-auto flex max-w-[85%] items-start gap-2 rounded-2xl rounded-tr-sm border border-border bg-surface px-4 py-3">
              <LuUser className="mt-0.5 size-4 shrink-0 text-subtle" aria-hidden />
              {visual.user}
            </div>
            <div
              className="flex max-w-[85%] items-start gap-2 rounded-2xl rounded-tl-sm px-4 py-3 text-accent-fg"
              style={{ background: project.accent }}
            >
              <LuBot className="mt-0.5 size-4 shrink-0" aria-hidden />
              {visual.bot}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 text-center">
            <LuCode className="size-10" style={{ color: project.accent }} aria-hidden />
            <p className="text-lg font-medium">{project.title}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** One card in the sticky stack. Shrinks slightly as the cards after it slide over it. */
export default function ProjectCard({ project, index, total, progress }: ProjectCardProps) {
  // Cards only stack (sticky) from md up; below that they scroll normally and shouldn't shrink.
  const stacked = useMediaQuery("(min-width: 768px)");
  const targetScale = stacked ? 1 - (total - index - 1) * 0.04 : 1;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="md:sticky md:h-[calc(100vh-8rem)]" style={{ top: `calc(7rem + ${index * 1.75}rem)` }}>
      <motion.article
        style={{ scale }}
        className="origin-top overflow-hidden rounded-[2rem] border border-border bg-surface shadow-card"
      >
        <div className="grid gap-8 p-6 md:grid-cols-[1fr_1.25fr] md:gap-10 md:p-10">
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-3 font-mono text-xs text-subtle">
              <span>
                <span className="text-accent-text">{pad(index + 1)}</span> / {pad(total)}
              </span>
              <span className="text-right">{project.kind}</span>
            </div>

            <h3 className="mt-6 text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">{project.title}</h3>
            <p className="mt-4 leading-relaxed text-muted">{project.body}</p>

            <ul className="mt-6 space-y-2.5">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm">
                  <LuCheck className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {(project.live || project.source) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg">
                    Live demo <LuArrowUpRight className="size-4" />
                  </a>
                )}
                {project.source && (
                  <a href={project.source} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-border-strong px-5 text-sm font-medium transition-colors hover:bg-surface-2">
                    Source code
                  </a>
                )}
              </div>
            )}

            <ul className="mt-6 flex flex-wrap gap-1.5 md:mt-auto md:pt-8">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <ProjectVisual project={project} />
        </div>
      </motion.article>
    </div>
  );
}
