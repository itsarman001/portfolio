import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";

export const About = () => {
  return (
    <section id="about-me" className="py-10">
      <SectionHeading>about me.</SectionHeading>

      <div className="mt-4 space-y-4 text-base font-normal leading-[1.6] text-foreground">
        <p className="max-w-2xl text-muted-foreground">
          I build SaaS dashboards, internal tools, and interactive web apps with
          Vue, Nuxt, React, Next.js, and TypeScript. Most of my work covers UI
          implementation, REST API integration, and state management inside
          sprint cycles.
        </p>

        <Link
          href="/about"
          prefetch={true}
          className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-foreground underline decoration-dotted decoration-zinc-400 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:decoration-zinc-600"
        >
          More about me
          <ArrowRight
            className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
};
