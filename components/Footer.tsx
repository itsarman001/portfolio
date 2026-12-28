import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { FooterActions } from "@/components/FooterActions";
import { TextRoll } from "@/components/ui/skiper-ui/skiper58";

const FOOTER_ROUTES = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/#experience-section" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/#skills" },
] as const;

export const Footer = () => {
  return (
    <footer
      id="connect-section"
      className="mt-12 pt-12 pb-10 text-foreground"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Let&apos;s work together
          </h2>
          <p className="text-sm text-pretty text-muted-foreground sm:text-base">
            I&apos;m open to full-time roles, remote or with relocation.
          </p>
        </div>

        <FooterActions />

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-muted-foreground">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {FOOTER_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="inline-flex items-center rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <TextRoll center>{route.label}</TextRoll>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#"
            className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
