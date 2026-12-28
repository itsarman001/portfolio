"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

import { MyAvatar } from "@/components/Avatar";
import { AnimatedTwitterX } from "@/components/animations/twitter-x";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StickyNote } from "@/components/desk/DeskAccents";
import { LinkedinIcon } from "@/components/ui/linkedin";
import { SendIcon } from "@/components/ui/send";
import { about } from "@/data/about";
import { cn } from "@/lib/utils";

interface AnimatedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface SocialCardItem {
  id: "x" | "linkedin" | "email";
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
    id: "x",
    platform: "X",
    handle: getHandle(about.social.twitter),
    href: about.social.twitter,
    cta: "Follow on X",
    icon: <AnimatedTwitterX size={18} strokeColor="currentColor" />,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: getHandle(about.social.linkedin, ""),
    href: about.social.linkedin,
    cta: "Connect on LinkedIn",
    icon: <LinkedinIcon size={16} className="inline-flex items-center justify-center" />,
  },
  {
    id: "email",
    platform: "Email",
    handle: about.social.email,
    href: `mailto:${about.social.email}`,
    cta: "Send an email",
    icon: <Mail className="size-4" aria-hidden="true" />,
  },
];

function AnimatedButtonIcon({
  id,
  iconRef,
}: {
  id: SocialCardItem["id"];
  iconRef: React.RefObject<AnimatedIconHandle | null>;
}) {
  const iconClass = "inline-flex items-center justify-center";
  switch (id) {
    case "x":
      return (
        <AnimatedTwitterX
          size={18}
          strokeColor="currentColor"
          className={iconClass}
        />
      );
    case "linkedin":
      return <LinkedinIcon ref={iconRef} size={16} className={iconClass} />;
    case "email":
      return <SendIcon ref={iconRef} size={16} className={iconClass} />;
  }
}

function ConnectSocialItem({
  item,
  isOpen,
  reduceMotion,
  buttonRef,
  onOpen,
  onClose,
  onToggle,
}: {
  item: SocialCardItem;
  isOpen: boolean;
  reduceMotion: boolean | null;
  buttonRef: (el: HTMLButtonElement | null) => void;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}) {
  const iconRef = useRef<AnimatedIconHandle | null>(null);

  return (
    <div
      onMouseEnter={() => {
        onOpen();
        if (!reduceMotion) {
          iconRef.current?.startAnimation();
        }
      }}
      onMouseLeave={() => {
        onClose();
        iconRef.current?.stopAnimation();
      }}
      className="relative"
    >
      {item.id === "email" ? (
        <div className="desk-chip-group inline-flex items-stretch">
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={isOpen}
            onClick={onToggle}
            className={cn(
              "desk-chip desk-btn-press inline-flex h-[34px] items-center rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground transition-[transform,box-shadow,background-color,border-color] duration-200 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isOpen && "z-10 bg-accent dark:border-primary",
            )}
          >
            <span>{item.platform}</span>
          </button>

          <a
            href={item.href}
            aria-label={`Send an email to ${about.social.email}`}
            className={cn(
              "desk-chip desk-btn-press -ml-px inline-flex size-[34px] shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-[transform,box-shadow,background-color,border-color] duration-200 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isOpen && "z-10 bg-accent dark:border-primary",
            )}
          >
            <AnimatedButtonIcon id={item.id} iconRef={iconRef} />
          </a>
        </div>
      ) : item.id === "x" ? (
        <AnimatedTwitterX
          size={18}
          strokeColor="currentColor"
          render={(eventProps, animationProps) => (
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={isOpen}
              onMouseEnter={eventProps.onMouseEnter}
              onMouseLeave={eventProps.onMouseLeave}
              onPointerEnter={eventProps.onPointerEnter}
              onFocus={eventProps.onFocus}
              onBlur={eventProps.onBlur}
              onClick={(event) => {
                eventProps.onClick(event);
                onToggle();
              }}
              className={cn(
                "desk-chip desk-btn-press inline-flex h-[34px] items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground transition-[transform,box-shadow,background-color,border-color] duration-200 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isOpen && "bg-accent dark:border-primary",
              )}
            >
              <span
                {...animationProps}
                className="inline-flex items-center justify-center"
              />
              <span>{item.platform}</span>
            </button>
          )}
        />
      ) : (
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={isOpen}
          onClick={onToggle}
          onFocus={() => {
            if (!reduceMotion) {
              iconRef.current?.startAnimation();
            }
          }}
          onBlur={() => iconRef.current?.stopAnimation()}
          className={cn(
            "desk-chip desk-btn-press inline-flex h-[34px] items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground transition-[transform,box-shadow,background-color,border-color] duration-200 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isOpen && "bg-accent dark:border-primary",
          )}
        >
          <AnimatedButtonIcon id={item.id} iconRef={iconRef} />
          <span>{item.platform}</span>
        </button>
      )}

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 6, scale: 0.96 }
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
            className="desk-card-static absolute bottom-full left-0 z-40 mb-2 w-60 rounded-xl border border-border bg-card p-3.5 text-card-foreground"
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
              {...(item.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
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
}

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
        {SOCIAL_ITEMS.map((item) => (
          <ConnectSocialItem
            key={item.id}
            item={item}
            isOpen={openId === item.id}
            reduceMotion={reduceMotion}
            buttonRef={(el) => {
              buttonRefs.current[item.id] = el;
            }}
            onOpen={() => setOpenId(item.id)}
            onClose={() =>
              setOpenId((prev) => (prev === item.id ? null : prev))
            }
            onToggle={() =>
              setOpenId((prev) => (prev === item.id ? null : item.id))
            }
          />
        ))}
      </div>
    </section>
  );
};
