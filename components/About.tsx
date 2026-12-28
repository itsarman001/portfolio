import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";

export const About = () => {
  return (
    <section id="about-me" className="py-10">
      <SectionHeading>about me.</SectionHeading>

      <div className="mt-4 max-w-2xl space-y-3 text-base font-normal leading-[1.6] text-muted-foreground">
        <p>
          Over nearly two years at Wiseboxs Softworks, I helped ship three live
          products: a project management SaaS, an ed-tech platform, and Krafon,
          an AI social media tool. I worked across the parts that break in
          production: heavy data tables, multi-step onboarding, layered filters,
          and tangled state bugs.
        </p>
        <p>
          Anyone can generate a screen now. If you need someone who owns the
          problem behind it, wires up real data, handles edge cases, and leaves
          code your team can change months later, I can help.{" "}
          <Link
            href="/about"
            className="group inline-flex items-center gap-1 whitespace-nowrap rounded-sm align-baseline font-medium text-foreground underline decoration-dotted decoration-zinc-400 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:decoration-zinc-600"
          >
            More about me
            <ArrowRight
              className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </p>
      </div>
    </section>
  );
};
