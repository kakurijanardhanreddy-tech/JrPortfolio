"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_IN_OUT, EASE_OUT } from "@theme";
import { markIntroDone } from "@hooks";
import { PROFILE } from "../../../content/site";
import { LOGO_PATHS } from "../logo";

const HOLD_MS = 2300; // how long the JR screen stays before lifting
const HOLD_MS_REDUCED = 500;
const HERO_HEAD_START_MS = 350; // hero starts while the curtain is still rising

/** Opening screen: the JR monogram draws itself, then the curtain lifts to reveal the site. */
export default function Intro() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hold = reduce ? HOLD_MS_REDUCED : HOLD_MS;
    const leave = setTimeout(() => setVisible(false), hold);
    const start = setTimeout(markIntroDone, hold + (reduce ? 0 : HERO_HEAD_START_MS));
    return () => {
      clearTimeout(leave);
      clearTimeout(start);
    };
  }, [reduce]);

  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      pathLength: { duration: 0.8, delay, ease: EASE_IN_OUT },
      opacity: { duration: 0.01, delay },
    },
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          role="status"
          aria-label="Loading"
          className="intro-overlay fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 bg-bg"
          style={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.85, ease: EASE_IN_OUT }}
        >
          <motion.svg
            viewBox="0 0 64 64"
            aria-hidden
            className="size-28 drop-shadow-[0_0_36px_var(--glow)] md:size-36"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <rect width="64" height="64" rx="16" className="fill-accent" />
            <g fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent-fg">
              <motion.path d={LOGO_PATHS.j} {...draw(0.45)} />
              <motion.path d={LOGO_PATHS.r} {...draw(0.9)} />
            </g>
          </motion.svg>

          <motion.p
            className="font-mono text-[11px] uppercase tracking-[0.32em] text-subtle md:text-xs"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.5, ease: EASE_OUT }}
          >
            {PROFILE.name}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
