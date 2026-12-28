import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  siBaseui,
  siCss,
  siFigma,
  siFramer,
  siGit,
  siGithub,
  siGraphql,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siPostgresql,
  siPrisma,
  siRadixui,
  siReact,
  siShadcnui,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siVuedotjs,
  siVuetify,
  type SimpleIcon,
} from "simple-icons";

import { SectionHeading } from "@/components/shared/SectionHeading";

interface ToolTile {
  name: string;
  icon: SimpleIcon;
  bg: string;
  fg: string;
}

const ROWS: readonly {
  direction: "left" | "right";
  duration: string;
  items: readonly ToolTile[];
}[] = [
  {
    direction: "left",
    duration: "34s",
    items: [
      { name: "TypeScript", icon: siTypescript, bg: "#3178C6", fg: "#ffffff" },
      { name: "JavaScript", icon: siJavascript, bg: "#F7DF1E", fg: "#111113" },
      { name: "Vue.js", icon: siVuedotjs, bg: "#0f2e22", fg: "#4FC08D" },
      { name: "Nuxt", icon: siNuxt, bg: "#f4f5f6", fg: "#00DC82" },
      { name: "React", icon: siReact, bg: "#111c24", fg: "#61DAFB" },
      { name: "Next.js", icon: siNextdotjs, bg: "#111113", fg: "#ffffff" },
      { name: "HTML5", icon: siHtml5, bg: "#E34F26", fg: "#ffffff" },
      { name: "CSS", icon: siCss, bg: "#663399", fg: "#ffffff" },
    ],
  },
  {
    direction: "right",
    duration: "40s",
    items: [
      { name: "Tailwind CSS", icon: siTailwindcss, bg: "#0b2530", fg: "#38BDF8" },
      { name: "shadcn/ui", icon: siShadcnui, bg: "#f4f4f6", fg: "#111113" },
      { name: "Vuetify", icon: siVuetify, bg: "#1867C0", fg: "#ffffff" },
      { name: "Figma", icon: siFigma, bg: "#1a181b", fg: "#F24E1E" },
      { name: "Motion", icon: siFramer, bg: "#18181b", fg: "#ffffff" },
      { name: "Radix UI", icon: siRadixui, bg: "#f4f4f6", fg: "#111113" },
      { name: "Base UI", icon: siBaseui, bg: "#141418", fg: "#f5f5f7" },
      { name: "Vite", icon: siVite, bg: "#211536", fg: "#a78bfa" },
    ],
  },
  {
    direction: "left",
    duration: "36s",
    items: [
      { name: "Git", icon: siGit, bg: "#F03C2E", fg: "#ffffff" },
      { name: "GitHub", icon: siGithub, bg: "#181717", fg: "#ffffff" },
      { name: "Node.js", icon: siNodedotjs, bg: "#1c3818", fg: "#6cc24a" },
      { name: "PostgreSQL", icon: siPostgresql, bg: "#edf3fc", fg: "#336791" },
      { name: "Prisma", icon: siPrisma, bg: "#151b26", fg: "#ffffff" },
      { name: "JWT", icon: siJsonwebtokens, bg: "#141416", fg: "#f5f5f7" },
      { name: "GraphQL", icon: siGraphql, bg: "#2b1022", fg: "#E10098" },
      { name: "Vercel", icon: siVercel, bg: "#f4f4f6", fg: "#000000" },
    ],
  },
];

const ALL_TOOL_NAMES = ROWS.flatMap((row) => row.items.map((item) => item.name));

function ToolIconTile({ tool }: { tool: ToolTile }) {
  return (
    <div
      title={tool.name}
      style={{ backgroundColor: tool.bg, color: tool.fg }}
      className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_2px_rgba(0,0,0,0.08)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 motion-reduce:transition-none dark:border-white/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] sm:size-16"
    >
      <svg
        role="img"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-7 sm:size-8"
      >
        <path d={tool.icon.path} />
      </svg>
    </div>
  );
}

export const ToolsMarquee = () => {
  return (
    <section id="stats" className="py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SectionHeading>tools i build with.</SectionHeading>

        <Link
          href="/about#skills"
          className="group inline-flex items-center gap-1 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Full stack
          <ArrowRight
            className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </Link>
      </div>

      <ul className="sr-only">
        {ALL_TOOL_NAMES.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="tools-marquee-mask mt-6 space-y-1.5 overflow-hidden"
      >
        {ROWS.map((row, rowIndex) => {
          const halfItems = [...row.items, ...row.items];
          return (
            <div key={rowIndex} className="tools-marquee-row overflow-hidden py-1">
              <div
                style={
                  {
                    "--marquee-duration": row.duration,
                  } as React.CSSProperties
                }
                className={`tools-marquee-track ${
                  row.direction === "left"
                    ? "tools-marquee-left"
                    : "tools-marquee-right"
                }`}
              >
                <div className="flex shrink-0 items-center gap-3 pr-3">
                  {halfItems.map((tool, idx) => (
                    <ToolIconTile key={`a-${tool.name}-${idx}`} tool={tool} />
                  ))}
                </div>
                <div className="flex shrink-0 items-center gap-3 pr-3">
                  {halfItems.map((tool, idx) => (
                    <ToolIconTile key={`b-${tool.name}-${idx}`} tool={tool} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
