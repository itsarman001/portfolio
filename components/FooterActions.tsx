"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Mail } from "lucide-react";

import { AnimatedTwitterX } from "@/components/animations/twitter-x";
import { GithubIcon, type GithubIconHandle } from "@/components/ui/github";
import {
  LinkedinIcon,
  type LinkedinIconHandle,
} from "@/components/ui/linkedin";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/skiper-ui/skiper101";
import { about } from "@/data/about";
import { SITE_TIMEZONE } from "@/data/site";

function formatIstTime(): string {
  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: SITE_TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    hourCycle: "h23",
  }).format(new Date());

  return `${formatted} IST`;
}

export function FooterActions() {
  const reduceMotion = useReducedMotion();
  const githubRef = useRef<GithubIconHandle>(null);
  const linkedinRef = useRef<LinkedinIconHandle>(null);
  const [timeText, setTimeText] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTimeText(formatIstTime());
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const iconButtonClass =
    "desk-chip desk-btn-press inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-[transform,box-shadow,background-color,border-color] duration-200 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:bg-muted";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={`mailto:${about.social.email}`}
          className="desk-btn-press inline-flex h-10 items-center gap-2 rounded-lg border-[1.5px] border-foreground bg-primary px-4 text-sm font-medium text-primary-foreground shadow-[2px_2px_0_0_var(--foreground)] transition-[transform,box-shadow,background-color] duration-150 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border dark:border-border dark:bg-foreground dark:text-background dark:shadow-none dark:hover:bg-foreground/90"
        >
          <Mail className="size-4" aria-hidden="true" />
          <span>Email Arman</span>
        </a>

        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={about.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              onMouseEnter={() => {
                if (!reduceMotion) githubRef.current?.startAnimation();
              }}
              onMouseLeave={() => githubRef.current?.stopAnimation()}
              onFocus={() => {
                if (!reduceMotion) githubRef.current?.startAnimation();
              }}
              onBlur={() => githubRef.current?.stopAnimation()}
              className={iconButtonClass}
            >
              <GithubIcon
                ref={githubRef}
                size={18}
                className="inline-flex items-center justify-center"
              />
            </a>
          </TooltipTrigger>
          <TooltipContent side="bottom">GitHub</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={about.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              onMouseEnter={() => {
                if (!reduceMotion) linkedinRef.current?.startAnimation();
              }}
              onMouseLeave={() => linkedinRef.current?.stopAnimation()}
              onFocus={() => {
                if (!reduceMotion) linkedinRef.current?.startAnimation();
              }}
              onBlur={() => linkedinRef.current?.stopAnimation()}
              className={iconButtonClass}
            >
              <LinkedinIcon
                ref={linkedinRef}
                size={18}
                className="inline-flex items-center justify-center"
              />
            </a>
          </TooltipTrigger>
          <TooltipContent side="bottom">LinkedIn</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <AnimatedTwitterX
              size={18}
              strokeColor="currentColor"
              render={(eventProps, animationProps) => (
                <a
                  href={about.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  onMouseEnter={eventProps.onMouseEnter}
                  onMouseLeave={eventProps.onMouseLeave}
                  onPointerEnter={eventProps.onPointerEnter}
                  onFocus={eventProps.onFocus}
                  onBlur={eventProps.onBlur}
                  onClick={eventProps.onClick}
                  className={iconButtonClass}
                >
                  <span
                    {...animationProps}
                    className="inline-flex items-center justify-center"
                  />
                </a>
              )}
            />
          </TooltipTrigger>
          <TooltipContent side="bottom">X</TooltipContent>
        </Tooltip>
      </div>

      <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground sm:text-[13px]">
        <span className="relative flex size-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-open)] opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex size-2 rounded-full bg-[var(--status-open)]" />
        </span>
        <span>
          Kolkata, West Bengal
          {timeText ? ` · ${timeText}` : ""}
        </span>
      </p>
    </div>
  );
}
