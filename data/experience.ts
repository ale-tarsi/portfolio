import { ExperienceItem, EducationItem, FocusArea } from "@/types";

const experienceEN: ExperienceItem[] = [
  {
    company: "IoT & Building Automation Company",
    role: "Software Developer",
    period: "Oct 2024 — Mar 2026",
    location: "Remote, Italy",
    type: "work",
    description:
      "Software development for web and mobile products in an IoT and building automation company, working with Angular, React, Ionic, and Next.js.",
    highlights: [
      "Frontend for real-time monitoring and control web platforms (WebSocket data, scheduling, graphical controls)",
      "Feature modules for a cross-platform mobile app (iOS/Android) with external API integrations",
      "UI mockups used by the team as implementation reference",
    ],
  },
];

const experienceIT: ExperienceItem[] = [
  {
    company: "Azienda IoT e Building Automation",
    role: "Sviluppatore software",
    period: "Ott 2024 — Mar 2026",
    location: "Da remoto, Italia",
    type: "work",
    description:
      "Sviluppo software per prodotti web e mobile in un'azienda IoT e building automation, con Angular, React, Ionic e Next.js.",
    highlights: [
      "Frontend di piattaforme web di monitoraggio e controllo in tempo reale (dati WebSocket, pianificazione, controlli grafici)",
      "Moduli funzionali per un'app mobile cross-platform (iOS/Android) con integrazioni API esterne",
      "Mockup UI usati dal team come riferimento di implementazione",
    ],
  },
];

const educationEN: EducationItem[] = [
  {
    institution: "42 Roma Luiss",
    degree: "Intensive Coding Program",
    period: "2022 — 2024",
    location: "Rome, Italy",
    notes:
      "Completed a project-based, peer-reviewed software engineering program covering C, C++, Python, web development, algorithms, data structures, and systems programming. The curriculum is entirely self-paced and driven by real engineering challenges.",
  },
  {
    institution: "Accademia Poliarte",
    degree: "Diploma in Industrial Design (equivalent to a Bachelor's degree)",
    period: "2019 — 2022",
    location: "Ancona, Italy",
    notes:
      "Three-year degree covering UX/UI design, digital product development, 3D modeling, and prototyping. This foundation directly informs how I approach interface structure and product thinking in engineering work.",
  },
];

const educationIT: EducationItem[] = [
  {
    institution: "42 Roma Luiss",
    degree: "Programma Intensivo di Sviluppo Software",
    period: "2022 — 2024",
    location: "Roma, Italia",
    notes:
      "Completato un programma di ingegneria del software basato su progetti e peer review che copre C, C++, Python, sviluppo web, algoritmi, strutture dati e programmazione di sistemi. Il curriculum è interamente autogestito e guidato da sfide ingegneristiche reali.",
  },
  {
    institution: "Accademia Poliarte",
    degree: "Diploma in Design Industriale (equipollente a laurea triennale)",
    period: "2019 — 2022",
    location: "Ancona, Italia",
    notes:
      "Laurea triennale che copre UX/UI design, sviluppo di prodotti digitali, modellazione 3D e prototipazione. Questa base informa direttamente l'approccio alla struttura delle interfacce e al pensiero di prodotto nel lavoro di ingegneria.",
  },
];

export function getExperience(locale: string): ExperienceItem[] {
  return locale === "it" ? experienceIT : experienceEN;
}

export function getEducation(locale: string): EducationItem[] {
  return locale === "it" ? educationIT : educationEN;
}

// Default EN exports kept for backward compatibility
export const experience = experienceEN;
export const education = educationEN;

export const focusAreas: FocusArea[] = [
  {
    title: "Product-minded development",
    description:
      "I start from the actual product problem, not the implementation path. That means making structural decisions early, avoiding complexity that doesn't serve the user, and keeping the component model aligned with the interaction model — not just the data model.",
  },
  {
    title: "Frontend engineering",
    description:
      "Frontend is system design, not UI assembly. Component boundaries, state ownership, rendering strategy, API integration, and accessibility are architectural decisions — they shape how the product behaves, not just how it looks.",
  },
  {
    title: "Operational tooling",
    description:
      "Internal tools are where most products quietly succeed or fail. Dashboards, admin flows, and management systems deserve the same structural care as customer-facing surfaces — because the people using them are doing consequential work.",
  },
  {
    title: "Design–engineering integration",
    description:
      "Having designed before building changes what I notice during implementation. Interaction implications, hierarchy issues, and spacing decisions read differently when you've worked on the other side of the handoff. The gap between intended experience and shipped product closes earlier.",
  },
];
