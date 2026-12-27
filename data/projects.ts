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
  caseStudy?: ProjectCaseStudy;
}

export const projects: ProjectItem[] = [
  {
    id: "crewbase",
    show: true,
    name: "Crewbase",
    status: "In Progress",
    year: "2026",
    role: "Creator",
    type: "Team Access Management App",
    stars: null,
    description:
      "A full-stack team access management app built with Next.js 16 to learn backend development: custom JWT authentication, relational data modeling, and role-based access control.",
    features: [
      "Custom login and registration with JWTs stored in HTTP-only cookies.",
      "Role-based access control with Admin, Manager, and User roles.",
      "Role-specific dashboards that render based on the signed-in user's role.",
      "Relational schema for teams and users using Prisma ORM and PostgreSQL.",
      "Secure API route handlers with request validation and bcrypt password hashing.",
      "React 19 server mutations with useActionState and useTransition.",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "bcrypt",
      "Tailwind CSS",
    ],
    images: [],
    links: {
      landing: "",
      live: "",
      source: "https://github.com/itsarman001/crewbase",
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
  },
  {
    id: "commitopia",
    show: true,
    name: "Commitopia",
    status: "In Progress",
    year: "2026",
    role: "Creator",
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
  },
  {
    id: "9xm-morning",
    show: true,
    name: "9xm-morning",
    year: "2026",
    role: "Creator",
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
  },
];
