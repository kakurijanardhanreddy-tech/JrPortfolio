import { ABOUT, EDUCATION, EXPERIENCE, HERO, PROFILE, SKILL_GROUPS } from "../../content/site";

const en = {
  meta: {
    title: PROFILE.siteTitle,
    description: PROFILE.siteDescription,
    ogTitle: PROFILE.siteTitle,
    ogDescription: PROFILE.siteDescription,
  },

  nav: {
    logo: PROFILE.shortName,
    about: "About",
    work: "Projects",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
    hire: "Get in touch",
    menu: "Menu",
    close: "Close",
    searchHint: "Search",
  },

  hero: {
    badge: PROFILE.availability,
    greeting: `Hi, I’m ${PROFILE.name}`,
    nameLines: HERO.nameLines,
    lineOne: HERO.line1,
    lineTwoPrefix: HERO.line2,
    rotating: HERO.rotatingWords,
    description: HERO.description,
    primaryCta: "View my projects",
    secondaryCta: "Download résumé",
    scroll: "Scroll",
    location: PROFILE.location,
    stats: HERO.stats,
  },

  marquee: { label: "Languages, tools and platforms I work with" },

  about: {
    label: "About",
    title: ABOUT.title,
    titleAccent: ABOUT.titleAccent,
    paragraphs: ABOUT.paragraphs,
    monogram: PROFILE.monogram,
    facts: {
      interest: {
  label: "Areas of Interest",
  value: "Full Stack, Backend & Cloud",
},
      location: { label: "Based in", value: PROFILE.location },
      timezone: { label: "Local time", value: "" },
      degree: { label: "Studying", value: PROFILE.degreeShort },
      looking: { label: "Looking for", value: ABOUT.lookingFor },
    },
  },

  work: {
    label: "Academic projects",
    title: "Things I’ve",
    titleAccent: "built",
    subtitle: "Hands-on projects that put my programming and database skills to work.",
  },

  experience: {
    label: "Experience & education",
    title: "Internships &",
    titleAccent: "education",
    jobs: EXPERIENCE,
    educationLabel: "Education",
    education: EDUCATION,
  },

  skills: {
    label: "Skills & certifications",
    title: "Technical",
    titleAccent: "skills",
    groups: SKILL_GROUPS,
    certLabel: "Certifications",
  },

  contact: {
    label: "Contact",
    title: "Let’s connect and",
    titleAccent: "work together.",
    subtitle: "Hiring for an entry-level role or have an opportunity in mind? I’d love to hear from you.",
    copyEmail: "Copy email",
    copied: "Copied!",
    phone: PROFILE.phone,
    form: {
      name: "Your name",
      email: "Your email",
      subject: "Subject",
      message: "Write your message…",
      submit: "Send message",
      sending: "Sending…",
      success: "Message sent — I’ll get back to you soon.",
      error: "Something went wrong. Please email me directly.",
      invalidEmail: "Please enter a valid email address.",
      required: "This field is required.",
    },
  },

  footer: {
    ctaLead: "Let’s work",
    ctaAccent: "together",
    owner: PROFILE.name,
    city: PROFILE.location,
    built: "Designed & built with Next.js, Tailwind CSS & Motion.",
    backToTop: "Back to top",
  },

  theme: { toggle: "Toggle theme", light: "Light", dark: "Dark" },

  palette: {
    placeholder: "Type a command or search…",
    empty: "No results found.",
    navigation: "Navigation",
    actions: "Actions",
    links: "Links",
    copyEmail: "Copy email address",
    toggleTheme: "Toggle light / dark",
    open: "Open command menu",
    resume: "Download résumé",
  },

  notFound: {
    code: "404",
    title: "This page wandered off.",
    body: "The link may be broken, or the page may have moved.",
    cta: "Back home",
  },
};

export default en;
