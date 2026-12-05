
/**
 * ============================================================
 * EDIT THIS FILE TO UPDATE YOUR WEBSITE
 * ============================================================
 * Central configuration for portfolio content.
 */

// ---------- 1. Your details ----------
export const PROFILE = {
  name: "Kakuri Janardhan Reddy",
  shortName: "janardhan",
  monogram: "KJR",
  availability: "Open to opportunities",
  email: "kakurijanardhanreddy@gmail.com",
  phone: "+91 63036 42205",
  phoneLink: "+916303642205",
  location: "[ Tech Enthusiast | Full Stack | Backend & Cloud ]",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  degreeShort: "B.Tech CSE · 2027",
  degreeFull: "B.Tech Computer Science Engineering",

  siteTitle:
    "Kakuri Janardhan Reddy — Computer Science Engineering Student",

  siteDescription:
    "Portfolio of Kakuri Janardhan Reddy, a final-year B.Tech Computer Science Engineering student with experience in Python, AWS cloud, DevOps fundamentals and cyber security.",
};

// ---------- 2. Social Links ----------
export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/kakurijanardhanreddy",

  // Add your GitHub profile URL here
  github: "",

  resume: "/Kakuri_Janardhan_Reddy_Resume.pdf",
};

// ---------- 3. Hero Section ----------
export const HERO = {
  nameLines: ["KAKURI JANARDHAN", "REDDY"],
  description: "Passionate about technology and building innovative web applications.",

  line1: "Learning, building",
  line2: "and growing with",

  rotatingWords: [
    "Python.",
    "the cloud.",
    "cyber security.",
    "AI.",
  ],

  stats: [
    { text: "8.67", label: "Current CGPA (out of 10)" },
    { value: 2, label: "Internships completed" },
    { value: 4, label: "Certifications" },
    { value: 3, label: "Academic projects" },
  ] as { text?: string; value?: number; label: string }[],
};

// ---------- 4. About ----------
export const ABOUT = {
  title: "Eager to start a career where I can",

  titleAccent: "learn, contribute and grow.",

  paragraphs: [
    "I’m a final-year B.Tech Computer Science Engineering student at Annamacharya Institute of Technology and Sciences, Rajampet. I’m seeking an entry-level position in a reputed organization where I can begin my professional career and contribute to its goals.",

    "Through internships in DevOps & cloud computing and cyber security, and academic projects in Python, I’ve built a practical foundation in programming, databases, cloud services and security — and I’m keen to keep strengthening my technical and analytical abilities in industry.",
  ],

  lookingFor: "Entry-level roles",
};

// ---------- 5. Project Types ----------

export type ProjectVisual =
  | {
      type: "menu";
      title: string;
      heading: string;
      items: string[];
    }
  | {
      type: "chat";
      title: string;
      user: string;
      bot: string;
    }
  | {
      type: "plain";
      title: string;
    };

export interface Project {
  title: string;
  kind: string;
  body: string;
  features: string[];
  tags: string[];
  accent: string;
  visual: ProjectVisual;
  live?: string;
  source?: string;
}

// ---------- Project Details ----------

export const PROJECTS: Project[] = [

  // Project 1: Doctor Mitra
  {
    title: "Doctor Mitra",

    kind: "Full Stack · Healthcare",

    body: "A full-stack healthcare appointment booking website designed to connect patients with doctors and simplify appointment scheduling and management.",

    features: [
      "Online and in-person appointment booking",
      "Doctor profiles and specialization management",
      "Appointment confirmation and rescheduling",
      "Role-based authentication and administration",
      "WhatsApp notification integration",
      "Duplicate appointment booking prevention",
      "Responsive healthcare website",
    ],

    tags: [
      "Python",
      "Django",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "WhatsApp API",
    ],

    accent: "#14b8a6",

    visual: {
      type: "menu",
      title: "Doctor Mitra",
      heading: "HEALTHCARE PORTAL",
      items: [
        "Find a Doctor",
        "Book Appointment",
        "Manage Appointments",
        "Hospital Departments",
        "Admin Dashboard",
      ],
    },

    // Add Doctor Mitra GitHub repository URL
    source: "https://github.com/kakurijanardhanreddy-tech/doctor-mitra.git",

    // Optional deployed website URL
    live: "",
  },

  // Project 2: Library Management System
  {
    title: "Library Management System",

    kind: "Python · Database",

    body: "A system to manage the day-to-day operations of a library — handling book issue and return, student details and live book availability — built in Python with database connectivity.",

    features: [
      "Book issue and return operations",
      "Student records and details management",
      "Real-time tracking of book availability",
    ],

    tags: [
      "Python",
      "SQL",
      "Database connectivity",
    ],

    accent: "#60a5fa",

    visual: {
      type: "menu",
      title: "library_system.py",
      heading: "LIBRARY MENU",
      items: [
        "Issue a book",
        "Return a book",
        "Student details",
        "Check availability",
      ],
    },

    // Add Library Management GitHub repository URL
    source: "",

    live: "",
  },

  // Project 3: AI Chatbot
  {
    title: "AI Chatbot",

    kind: "Python · Generative AI",

    body: "A Python-based AI chatbot powered by the Google Gemini API that answers user questions and provides smart, conversational responses.",

    features: [
      "Integrates the Google Gemini API",
      "Answers questions with smart, context-aware replies",
      "Built end-to-end in Python",
    ],

    tags: [
      "Python",
      "Google Gemini API",
      "AI",
    ],

    accent: "#c084fc",

    visual: {
      type: "chat",
      title: "chatbot.py",
      user: "What can you help me with?",
      bot: "Ask me anything — I’ll do my best to give a helpful answer.",
    },

    // Add AI Chatbot GitHub repository URL
    source: "https://github.com/kakurijanardhanreddy-tech/codealpha_language-translator.git",

    live: "",
  },
];

// ---------- 6. Internships / Work Experience ----------

export const EXPERIENCE = [
  {
    period: "Internship",

    role: "DevOps Fundamentals & Cloud Computing",

    company: "AWS Cloud Intern",

    intro: "Learned the basics of DevOps and cloud computing with hands-on exposure to GitHub and AWS services.",

    points: [
      "Learned the fundamentals of DevOps and cloud computing",
      "Worked with GitHub and AWS services",
      "Gained knowledge of cloud storage and deployment",
    ],
  },

  {
    period: "Internship",

    role: "Cyber Security",

    company: "Cyber Security Intern",

    intro: "Built knowledge of information security fundamentals, network security and vulnerability awareness.",

    points: [
      "Learned the fundamentals of cybersecurity and information security.",
      "Gained knowledge of network security and common cyber threats.",
    ] as string[],
  },
];

// ---------- 7. Education ----------

export const EDUCATION = [
  {
    period: "2024 — 2027",
    title: "B.Tech — Computer Science Engineering",
    place: "Annamacharya Institute of Technology and Sciences, Rajampet",
    score: "Current CGPA: 8.67 / 10",
    status: "Pursuing",
  },

  {
    period: "2021 — 2024",
    title: "Diploma",
    place: "Dr. K.V. Subba Reddy Institute of Science and Technology, Kurnool",
    score: "Percentage: 87.29%",
    status: "Completed",
  },

  {
    period: "2021",
    title: "SSC",
    place: "Sree Rama Krishna (E/M) High School, Nandyal",
    score: "Percentage: 94%",
    status: "Completed",
  },
];

// ---------- 8. Technical Skills ----------

export const SKILL_GROUPS = [
  {
    title: "Programming languages",
    items: ["Python", "Java", "C Programming"],
  },

  {
    title: "Web technologies",
    items: ["HTML", "CSS"],
  },

  {
    title: "Database",
    items: ["SQL"],
  },

  {
    title: "Cloud & DevOps",
    items: ["AWS Cloud", "DevOps Fundamentals", "GitHub"],
  },

  {
    title: "Cyber security",
    items: [
      "Information Security",
      "Network Security",
      "Vulnerability Awareness",
    ],
  },
];

// ---------- 9. Certifications ----------

export const CERTIFICATIONS = [
  {
    title: "Python Programming Essentials",
    issuer: "Certification",
  },

  {
    title: "Cisco Networking Basics",
    issuer: "Cisco",
  },

  {
    title: "DevOps and Cloud Computing Fundamentals",
    issuer: "Certification",
  },

  {
    title: "Introduction to Cyber Security",
    issuer: "Cisco",
  },
];

// ---------- 10. Scrolling Tech Strip ----------

export const TECH_STRIP = [
  "python",
  "java",
  "c",
  "html",
  "css",
  "sql",
  "aws",
  "github",
  "gemini",
  "cisco",
];

// ---------- 11. Achievements ----------

export const ACHIEVEMENTS = [
  {
    title: "NPTEL - Internet of Things (IoT)",

    issuer: "NPTEL",

    score: "91%",

    rank: "All India Top 5%",

    description:
      "Scored 91 in the NPTEL examination in Internet of Things (IoT), ranking in the All India Top 5%.",
  },
];

