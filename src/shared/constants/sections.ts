export const SECTIONS = {
  HERO: "top",
  ABOUT: "about",
  WORK: "work",
  EXPERIENCE: "experience",
  SKILLS: "skills",
  CONTACT: "contact",
} as const;

export type SectionId = (typeof SECTIONS)[keyof typeof SECTIONS];

export const NAV_ITEMS = [
  { id: SECTIONS.ABOUT, key: "about" },
  { id: SECTIONS.WORK, key: "work" },
  { id: SECTIONS.EXPERIENCE, key: "experience" },
  { id: SECTIONS.SKILLS, key: "skills" },
] as const;
