"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";

import { MyAvatar } from "@/components/Avatar";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { XIcon } from "@/components/icons/XIcon";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StickyNote } from "@/components/desk/DeskAccents";
import { about } from "@/data/about";
import { cn } from "@/lib/utils";

interface SocialCardItem {
  id: string;
  platform: string;
  handle: string;
  href: string;
  cta: string;
  icon: ReactNode;
}

function getHandle(url: string, prefix = "@"): string {
  const path = new URL(url).pathname.replace(/^\/|\/$/g, "");
  return `${prefix}${path}`;
}

const SOCIAL_ITEMS: SocialCardItem[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: getHandle(about.social.github),
    href: about.social.github,
    cta: "Follow on GitHub",
    icon: <GithubIcon className="size-4" />,
  },
  {
    id: "x",
    platform: "X",
    handle: getHandle(about.social.twitter),
    href: about.social.twitter,
    cta: "Follow on X",
    icon: <XIcon className="size-4" />,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: getHandle(about.social.linkedin, ""),
    href: about.social.linkedin,
    cta: "Connect on LinkedIn",
    icon: <LinkedinIcon className="size-4" />,
  },
];

export const Connect = () => {
  const reduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!openId) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const current = openId;
        setOpenId(null);
        buttonRefs.current[current]?.focus();
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenId(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [openId]);

  return (
    <section id="connect-section" className="py-10">
      <div className="flex flex-wrap items-center gap-3">
        <SectionHeading>connect with me.</SectionHeading>
        <StickyNote tilt="left">say hi!</StickyNote>
      </div>

      <div ref={containerRef} className="mt-4 flex flex-wrap gap-2.5">
        {SOCIAL_ITEMS.map((item) => {
          const isOpen = openId === item.id;

          return (
            <div
              key={item.id}
              onMouseEnter={() => setOpenId(item.id)}
              onMouseLeave={() => setOpenId((prev) => (prev === item.id ? null : prev))}
              className="relative"
            >
              <button
                ref={(el) => {
                  buttonRefs.current[item.id] = el;
                }}
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenId((prev) => (prev === item.id ? null : item.id))
                }
                className={cn(
                  "desk-chip desk-btn-press inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-[transform,box-shadow,background-color] duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:bg-muted",
                  isOpen && "bg-accent dark:border-foreground/30 dark:bg-muted",
                )}
              >
                {item.icon}
                <span>{item.platform}</span>
              </button>

              <AnimatePresence>
                {isOpen ? (
                  <motion.div
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 6, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0, transition: { duration: 0 } }
                        : { opacity: 0, y: 4, scale: 0.96 }
                    }
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.16, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="desk-card-static absolute bottom-full left-0 z-40 mb-2 w-60 rounded-xl border border-border bg-card p-3.5 text-card-foreground dark:shadow-xl"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <MyAvatar asLink={false} className="size-10 rounded-lg" />
                      <span
                        aria-hidden="true"
                        className="flex size-8 rotate-6 items-center justify-center rounded-lg border border-border bg-background text-foreground shadow-sm"
                      >
                        {item.icon}
                      </span>
                    </div>

                    <div className="mt-3 space-y-0.5">
                      <p className="text-sm font-semibold text-foreground">
                        {about.name}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {item.handle}
                      </p>
                    </div>

                    <p className="mt-2.5 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      <span>{about.location}</span>
                    </p>

                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="desk-btn-press mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md border-[1.5px] border-foreground bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-[2px_2px_0_0_var(--foreground)] transition-[transform,box-shadow,background-color] duration-150 hover:bg-primary/90 dark:border dark:border-border dark:bg-background dark:text-foreground dark:shadow-none dark:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
