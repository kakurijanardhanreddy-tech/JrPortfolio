"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform,
} from "motion/react";
import { LuArrowDown, LuArrowRight, LuDownload } from "react-icons/lu";
import { asset } from "@config";
import { EASE_OUT } from "@theme";
import { t } from "@i18n";
import { LINKS, SECTIONS } from "@constants";
import { Button, FocusName } from "@components";
import { useIntroDone } from "@hooks";

const ROTATE_EVERY_MS = 2200;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const ready = useIntroDone(); // hero entrance waits for the opening JR screen

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 0.8, delay, ease: EASE_OUT },
  });

  // Cursor-following glow
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const glowX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const glowY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(520px circle at ${glowX}px ${glowY}px, var(--glow), transparent 70%)`;

  // Content drifts up and fades as the hero scrolls away
  // (Driven by raw scroll distance so it is exactly fully visible and in place at the top of the page.)
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 800], [0, 160]);
  const contentOpacity = useTransform(scrollY, [0, 560], [1, 0]);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % t.hero.rotating.length), ROTATE_EVERY_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={ref}
      id={SECTIONS.HERO}
      onMouseMove={handleMove}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 md:pt-36"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-radial" />
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block" style={{ background: glow }} />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]"
      />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container-page relative flex flex-1 flex-col items-center text-center">
        <motion.div {...enter(0)} className="flex flex-wrap items-center justify-center gap-3">

          <span className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">{t.hero.location}</span>
        </motion.div>

        <div className="mt-10 w-full px-4 md:mt-14">
          <FocusName
            start={ready}
            lines={t.hero.nameLines.map((text, i) => ({ text, className: i > 0 ? "text-accent-text" : undefined }))}
          />
        </div>

        <motion.p {...enter(0.15)} className="mt-6 text-[clamp(1.05rem,2.2vw,1.6rem)] font-medium text-muted">
          {t.hero.lineOne} {t.hero.lineTwoPrefix}{" "}
          <span className="relative inline-flex overflow-hidden pb-[0.1em] align-bottom">
            <AnimatePresence mode="wait">
              <motion.span
                key={t.hero.rotating[wordIndex]}
                className="serif-accent inline-block pr-[0.1em] text-accent-text"
                initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
              >
                {t.hero.rotating[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.p>

        <motion.div {...enter(0.3)} className="mt-6 flex flex-col items-center gap-6">
          <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">{t.hero.description}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={`#${SECTIONS.WORK}`}>
              {t.hero.primaryCta}
              <LuArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href={asset(LINKS.RESUME)} external variant="secondary">
              <LuDownload className="size-4" />
              {t.hero.secondaryCta}
            </Button>
          </div>
        </motion.div>

        
      </motion.div>

      <motion.a
        href={`#${SECTIONS.WORK}`}
        aria-label={t.hero.scroll}
        className="absolute bottom-6 right-6 hidden size-12 place-items-center rounded-full border border-border text-subtle transition-colors hover:text-fg lg:grid"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <LuArrowDown className="size-4" />
      </motion.a>
    </section>
  );
}
