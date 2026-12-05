"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@theme";
import { cn } from "@utils";

interface FocusLine {
  text: string;
  /** Extra classes for the whole line (e.g. a colour). */
  className?: string;
}

interface FocusNameProps {
  lines: FocusLine[];
  /** The sequence waits until this is true (e.g. after the intro screen). */
  start: boolean;
  /** Time the focus frame rests on each word. */
  stepMs?: number;
  className?: string;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const FIRST_DELAY_MS = 250;

/**
 * Blurred name, a corner-bracket "focus frame" hops from word to word sharpening each one,
 * then expands to frame the whole name.
 */
export default function FocusName({ lines, start, stepMs = 850, className }: FocusNameProps) {
  const reduce = useReducedMotion();

  const words = lines
    .flatMap((line, lineIndex) => line.text.split(" ").map((word) => ({ word, lineIndex })))
    .map((entry, index) => ({ ...entry, index }));
  const total = words.length;

  // -1 = waiting, 0..total-1 = focusing that word, total = settled (whole name framed)
  const [active, setActive] = useState(-1);
  const [box, setBox] = useState<Box | null>(null);
  const wrapRef = useRef<HTMLHeadingElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const settled = active >= total;

  useEffect(() => {
    if (!start) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (reduce) {
      timers.push(setTimeout(() => setActive(total), 0));
    } else {
      for (let i = 0; i <= total; i++) {
        timers.push(setTimeout(() => setActive(i), FIRST_DELAY_MS + i * stepMs));
      }
    }
    return () => timers.forEach(clearTimeout);
  }, [start, reduce, total, stepMs]);

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap || active < 0) return;
    const targets = (active >= total ? wordRefs.current : [wordRefs.current[active]]).filter(
      (el): el is HTMLSpanElement => Boolean(el),
    );
    if (!targets.length) return;

    const origin = wrap.getBoundingClientRect();
    const rects = targets.map((el) => el.getBoundingClientRect());
    const left = Math.min(...rects.map((r) => r.left));
    const top = Math.min(...rects.map((r) => r.top));
    const right = Math.max(...rects.map((r) => r.right));
    const bottom = Math.max(...rects.map((r) => r.bottom));
    const pad = active >= total ? 20 : 10;

    setBox({
      x: left - origin.left - pad,
      y: top - origin.top - pad * 0.5,
      w: right - left + pad * 2,
      h: bottom - top + pad,
    });
  }, [active, total]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  // Keep the frame on target when the layout changes (resize, web font arriving).
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new ResizeObserver(measure);
    observer.observe(wrap);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [measure]);

  const cornerColour = settled ? "border-accent-text" : "border-fg";
  const corner =
    "absolute size-[clamp(10px,1.4vw,18px)] border-0 transition-colors duration-500 drop-shadow-[0_0_6px_var(--glow)]";

  return (
    <h1
      ref={wrapRef}
      aria-label={lines.map((line) => line.text).join(" ")}
      className={cn(
        "relative mx-auto w-fit max-w-full font-display uppercase tracking-tight",
        // Sized by width AND height so the whole hero fits a laptop screen.
        // `leading` must come after the font-size class (tailwind-merge drops it otherwise).
        "text-[clamp(2.6rem,min(17vw,15vh),8.5rem)] md:text-[clamp(2.6rem,min(10.5vw,15vh),8.5rem)] leading-[0.95]",
        className,
      )}
    >
      {lines.map((line, lineIndex) => (
        <span
          key={lineIndex}
          aria-hidden
          className={cn("flex flex-wrap justify-center gap-x-[0.22em]", line.className)}
        >
          {words
            .filter((entry) => entry.lineIndex === lineIndex)
            .map(({ word, index }) => {
              const sharp = settled || active === index;
              return (
                <span
                  key={index}
                  ref={(el) => {
                    wordRefs.current[index] = el;
                  }}
                  className="inline-block transition-[filter,opacity] duration-500 ease-out"
                  style={{ filter: sharp ? "blur(0px)" : "blur(12px)", opacity: sharp ? 1 : 0.3 }}
                >
                  {word}
                </span>
              );
            })}
        </span>
      ))}

      {box && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0"
          initial={{ x: box.x, y: box.y, width: box.w, height: box.h, opacity: 0 }}
          animate={{ x: box.x, y: box.y, width: box.w, height: box.h, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.55, ease: EASE_OUT }}
        >
          <span className={cn(corner, cornerColour, "left-0 top-0 border-l-2 border-t-2")} />
          <span className={cn(corner, cornerColour, "right-0 top-0 border-r-2 border-t-2")} />
          <span className={cn(corner, cornerColour, "bottom-0 left-0 border-b-2 border-l-2")} />
          <span className={cn(corner, cornerColour, "bottom-0 right-0 border-b-2 border-r-2")} />
        </motion.span>
      )}
    </h1>
  );
}
