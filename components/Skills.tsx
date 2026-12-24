import {
  Code2,
  Database,
  Layers,
  Palette,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { skills } from "@/data/skills";

const CATEGORY_ICON: Record<string, LucideIcon> = {
  Languages: Code2,
  Frameworks: Layers,
  "UI & Styling": Palette,
  Tools: Wrench,
  "Learning / familiar with": Database,
};

export const Skills = () => {
  const visibleSkills = skills.filter((group) => group.visible);

  return (
    <section id="skills" className="py-10">
      <SectionHeading>tech stack.</SectionHeading>

      <div className="mt-6 space-y-5">
        {visibleSkills.map((group) => {
          const Icon = CATEGORY_ICON[group.category] ?? Code2;

          return (
            <div key={group.category} className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {group.category}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="desk-chip inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-sm text-foreground"
                  >
                    <Icon
                      className="size-3.5 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};
