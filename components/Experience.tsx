import { ArrowUpRight, Building2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { experiences } from "@/data/experience";

export const Experience = () => {
  const years = Array.from(new Set(experiences.map((item) => item.year))).sort(
    (a, b) => b - a,
  );

  return (
    <section id="experience-section" className="py-10">
      <SectionHeading>experience.</SectionHeading>

      <div className="mt-6 space-y-10">
        {years.map((year) => {
          const items = experiences.filter((item) => item.year === year);

          return (
            <div
              key={year}
              className="grid gap-4 sm:grid-cols-[72px_1fr] sm:gap-6"
            >
              <div className="pt-1 font-mono text-sm font-medium text-muted-foreground">
                {year}
              </div>

              <ul className="relative space-y-10 border-l-[1.5px] border-border dark:border-l pl-6">
                {items.map((item) => (
                  <li key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="desk-chip absolute -left-[37px] top-0.5 flex size-6 items-center justify-center rounded-full border border-border bg-card text-foreground"
                    >
                      <Building2 className="size-3.5" />
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={item.company.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-[var(--sticky)] decoration-2 underline-offset-4 transition-colors hover:decoration-foreground dark:decoration-primary/60 dark:decoration-1 dark:hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                          >
                            {item.company.name}
                            <ArrowUpRight
                              className="size-3.5 text-muted-foreground"
                              aria-hidden="true"
                            />
                          </a>
                          <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                            {item.employment.location}
                          </span>
                        </div>

                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {item.role} · {item.employment.type}
                        </p>
                      </div>

                      <p className="font-mono text-xs text-muted-foreground">
                        {item.employment.startDate} –{" "}
                        {item.employment.endDate ?? "Present"}
                      </p>
                    </div>

                    {item.summary ? (
                      <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                        {item.summary}
                      </p>
                    ) : null}

                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
                      {item.responsibilities.slice(0, 3).map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="desk-chip rounded-md border border-border bg-card px-2 py-0.5 font-mono text-xs text-muted-foreground dark:text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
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
