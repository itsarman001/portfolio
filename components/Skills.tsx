import {
  Code2,
  Database,
  Layers,
  Palette,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  siCss,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siPostgresql,
  siPrisma,
  siReact,
  siShadcnui,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  siVuetify,
  type SimpleIcon,
} from "simple-icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";

const CATEGORY_ICON: Record<string, LucideIcon> = {
  Languages: Code2,
  Frameworks: Layers,
  "UI & Styling": Palette,
  Tools: Wrench,
  "Learning / familiar with": Database,
};

const SKILL_ICON: Record<string, SimpleIcon> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  HTML: siHtml5,
  CSS: siCss,
  "Vue.js": siVuedotjs,
  Nuxt: siNuxt,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "ShadCN UI": siShadcnui,
  Vuetify: siVuetify,
  Figma: siFigma,
  Git: siGit,
  GitHub: siGithub,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  JWT: siJsonwebtokens,
};

export const Skills = ({ className }: { className?: string }) => {
  const visibleSkills = skills.filter((group) => group.visible);

  return (
    <section id="skills" className={cn("py-10", className)}>
      <SectionHeading>tech stack.</SectionHeading>

      <div className="mt-6 space-y-5">
        {visibleSkills.map((group) => {
          const FallbackIcon = CATEGORY_ICON[group.category] ?? Code2;

          return (
            <div key={group.category} className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {group.category}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const icon = SKILL_ICON[item];

                  return (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-sm text-foreground"
                    >
                      {icon ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-muted-foreground"
                        >
                          <path d={icon.path} />
                        </svg>
                      ) : (
                        <FallbackIcon
                          className="size-3.5 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};
