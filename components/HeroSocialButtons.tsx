"use client";

import { useRef } from "react";
import { useReducedMotion } from "motion/react";
import { FileText } from "lucide-react";
import { GithubIcon, type GithubIconHandle } from "@/components/ui/github";
import {
  LinkedinIcon,
  type LinkedinIconHandle,
} from "@/components/ui/linkedin";
import { XIcon, type XIconHandle } from "@/components/ui/x";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/skiper-ui/skiper101";
import { cn } from "@/lib/utils";

interface HeroSocialButtonsProps {
  resumeUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  githubUrl: string;
}

export function HeroSocialButtons({
  resumeUrl,
  twitterUrl,
  linkedinUrl,
  githubUrl,
}: HeroSocialButtonsProps) {
  const reduceMotion = useReducedMotion();
  const xRef = useRef<XIconHandle>(null);
  const linkedinRef = useRef<LinkedinIconHandle>(null);
  const githubRef = useRef<GithubIconHandle>(null);

  const primaryBtnClass = cn(
    buttonVariants({ variant: "default", size: "lg" }),
    "gap-2 px-3.5",
  );

  const btnClass = cn(
    buttonVariants({ variant: "ghost", size: "lg" }),
    "gap-2 px-3",
  );

  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={primaryBtnClass}
          >
            <FileText className="size-4" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </TooltipTrigger>
        <TooltipContent side="bottom">View resume</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => {
              if (!reduceMotion) xRef.current?.startAnimation();
            }}
            onMouseLeave={() => xRef.current?.stopAnimation()}
            onFocus={() => {
              if (!reduceMotion) xRef.current?.startAnimation();
            }}
            onBlur={() => xRef.current?.stopAnimation()}
            className={btnClass}
          >
            <XIcon
              ref={xRef}
              size={16}
              className="inline-flex items-center justify-center"
            />
            <span>X</span>
          </a>
        </TooltipTrigger>
        <TooltipContent side="bottom">Connect on X</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => {
              if (!reduceMotion) linkedinRef.current?.startAnimation();
            }}
            onMouseLeave={() => linkedinRef.current?.stopAnimation()}
            onFocus={() => {
              if (!reduceMotion) linkedinRef.current?.startAnimation();
            }}
            onBlur={() => linkedinRef.current?.stopAnimation()}
            className={btnClass}
          >
            <LinkedinIcon
              ref={linkedinRef}
              size={16}
              className="inline-flex items-center justify-center"
            />
            <span>LinkedIn</span>
          </a>
        </TooltipTrigger>
        <TooltipContent side="bottom">Connect on LinkedIn</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => {
              if (!reduceMotion) githubRef.current?.startAnimation();
            }}
            onMouseLeave={() => githubRef.current?.stopAnimation()}
            onFocus={() => {
              if (!reduceMotion) githubRef.current?.startAnimation();
            }}
            onBlur={() => githubRef.current?.stopAnimation()}
            className={btnClass}
          >
            <GithubIcon
              ref={githubRef}
              size={16}
              className="inline-flex items-center justify-center"
            />
            <span>GitHub</span>
          </a>
        </TooltipTrigger>
        <TooltipContent side="bottom">See more of my work on GitHub</TooltipContent>
      </Tooltip>
    </div>
  );
}
