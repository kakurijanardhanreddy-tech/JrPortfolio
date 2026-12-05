import { cn } from "@utils";

/** The two strokes of the JR monogram (64×64 grid). Shared by the navbar logo, the intro and the favicon. */
export const LOGO_PATHS = {
  j: "M27 15V36C27 44.5 23 49 17.5 49C14.5 49 12.2 47.8 10.5 45.5",
  r: "M37 49V15H45C50.5 15 53.5 18.2 53.5 23.5C53.5 28.8 50.5 32 45 32H37M45.5 32L54 49",
} as const;

/** JR monogram on an accent tile. Colours follow the theme (accent / accent-fg). */
export default function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label="JR logo" className={cn("size-9", className)}>
      <rect width="64" height="64" rx="16" className="fill-accent" />
      <g fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent-fg">
        <path d={LOGO_PATHS.j} />
        <path d={LOGO_PATHS.r} />
      </g>
    </svg>
  );
}
