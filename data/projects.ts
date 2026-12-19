export interface ProjectCaseStudy {
  overview: string;
  whatIMade: string;
  implementation: string;
  outcome: string;
}

export interface ProjectItem {
  id: string;
  show: boolean;
  name: string;
  status?: string;
  year: string;
  role: string;
  type: string;
  stars: number | null;
  description: string;
  features: string[];
  technologies: string[];
  images: string[];
  links: {
    landing: string;
    live: string;
    source: string;
  };
  caseStudy: ProjectCaseStudy;
}

export const projects: ProjectItem[] = [
  {
    id: "9xm-morning",
    show: true,
    name: "9xm-morning",
    year: "2026",
    role: "Creator (Placeholder)",
    type: "Ambient Web Experience",
    stars: null,
    description:
      "A nostalgic single-page ambient experience of Indian household mornings in the 9XM era (about 2008–2015), featuring a cozy illustrated living room, a functional retro remote as the only interactive UI, and a curated Bollywood playlist.",
    features: [
      "Cozy illustrated living room ambient scene.",
      "Functional retro remote as the sole interactive UI.",
      "Curated Bollywood playlist.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    images: [],
    links: {
      landing: "",
      live: "https://9xm-morning.vercel.app/",
      source: "https://github.com/itsarman001/9xm-morning",
    },
    caseStudy: {
      overview:
        "[Placeholder — awaiting final notes] Nostalgic single-page ambient experience of Indian household mornings in the 9XM era (about 2008–2015).",
      whatIMade:
        "[Placeholder — awaiting final notes] Cozy illustrated living room, functional retro remote UI, and curated Bollywood playlist (designed without TV/CRT elements or religious imagery).",
      implementation:
        "[Placeholder — awaiting final notes] Add implementation notes once provided.",
      outcome:
        "[Placeholder — awaiting final notes] Add outcome and learnings once provided.",
    },
  },
  {
    id: "commitopia",
    show: true,
    name: "Commitopia",
    status: "In Progress",
    year: "2026",
    role: "Creator (Placeholder)",
    type: "Interactive Isometric World",
    stars: null,
    description:
      "Enter a GitHub username to get a procedurally generated interactive isometric world built from contributions, repositories, languages, stars, and forks. Stateless with no database or auth.",
    features: [
      "Procedural interactive isometric world from GitHub activity.",
      "Maps contributions, repos, languages, stars, and forks.",
      "Stateless architecture with no database or authentication.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PixiJS",
      "GitHub GraphQL",
      "GitHub REST API",
      "Vercel",
    ],
    images: [],
    links: {
      landing: "",
      live: "",
      source: "https://github.com/itsarman001/commitopia",
    },
    caseStudy: {
      overview:
        "[Placeholder — awaiting final notes] Procedurally generated interactive isometric world driven by a user's GitHub profile.",
      whatIMade:
        "[Placeholder — awaiting final notes] Interactive isometric world powered by PixiJS and GitHub GraphQL/REST APIs.",
      implementation:
        "[Placeholder — awaiting final notes] Stateless Next.js, TypeScript, Tailwind CSS, and PixiJS application deployed on Vercel.",
      outcome:
        "[Placeholder — awaiting final notes] Add outcome and learnings once provided.",
    },
  },
  {
    id: "krafon",
    show: true,
    name: "Krafon",
    year: "2025 – 2026",
    role: "Frontend Developer",
    type: "AI Social Media SaaS",
    stars: null,
    description:
      "AI social media management SaaS built with Vue 3 and Nuxt 4 at Wiseboxs. Schedules and publishes across Facebook, Instagram, Threads, LinkedIn, and YouTube from one dashboard.",
    features: [
      "Responsive UI and feature development across Vue 3 and Nuxt 4.",
      "REST API integration for multi-platform scheduling and publishing.",
      "UX enhancements across Facebook, Instagram, Threads, LinkedIn, and YouTube workflows.",
    ],
    technologies: ["Vue.js 3", "Nuxt 4", "TypeScript", "Vuetify", "Tailwind CSS"],
    images: [],
    links: {
      landing: "https://krafon.com/",
      live: "https://app.krafon.com/",
      source: "",
    },
    caseStudy: {
      overview:
        "[Placeholder — awaiting final notes] AI social media management SaaS built with Vue 3 and Nuxt 4 at Wiseboxs.",
      whatIMade:
        "[Placeholder — awaiting final notes] Responsive UI, feature development, API integration, and UX enhancements for the unified scheduling dashboard.",
      implementation:
        "[Placeholder — awaiting final notes] Built with Vue 3 and Nuxt 4.",
      outcome:
        "[Placeholder — awaiting final notes] Add outcome and learnings once provided.",
    },
  },
];
