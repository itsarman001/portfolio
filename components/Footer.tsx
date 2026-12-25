import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { about } from "@/data/about";
import { TextRoll } from "@/components/ui/skiper-ui/skiper58";
import { SITE_TIMEZONE } from "@/data/site";
import { getCurrentYear } from "@/lib/age";

const FOOTER_ROUTES = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/#experience-section" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/#skills" },
] as const;

const THANK_YOU_ASCII = String.raw`
 _____ _                 _     __   __
|_   _| |__   __ _ _ __ | | __ \ \ / /__  _   _
  | | | '_ \ / _' | '_ \| |/ /  \ V / _ \| | | |
  | | | | | | (_| | | | |   <    | | (_) | |_| |
  |_| |_| |_|\__,_|_| |_|_|\_\   |_|\___/ \__,_|
`.trim();

function getTwitterHandle(url: string): string {
  const path = new URL(url).pathname.replace(/^\/|\/$/g, "");
  return `@${path}`;
}

export const Footer = async () => {
  const year = await getCurrentYear();
  const handle = getTwitterHandle(about.social.twitter);

  return (
    <footer className="mt-10 border-t-[1.5px] border-border py-10 text-sm text-muted-foreground dark:border-t">
      <div className="space-y-6">
        <div className="overflow-x-auto">
          <span className="sr-only">Thank You</span>
          <pre
            aria-hidden="true"
            className="font-mono text-[9px] leading-[1.15] text-foreground/80 sm:text-xs"
          >
            {THANK_YOU_ASCII}
          </pre>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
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

          <span className="font-mono text-xs">{SITE_TIMEZONE}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
          <p>
            © {year} {about.name} · <span className="font-mono">{handle}</span>
          </p>

          <a
            href="#"
            className="desk-chip desk-btn-press inline-flex items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1 font-medium text-foreground transition-[transform,box-shadow,background-color] duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:bg-muted"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
