import { Building2, Code2, Hammer, MapPin } from "lucide-react";

import { MyAvatar } from "@/components/Avatar";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { XIcon } from "@/components/icons/XIcon";
import { OpenSourcePill } from "@/components/OpenSourcePill";
import { LinkPreview } from "@/components/aceternity/link-preview";
import { HandArrow, StickyNote } from "@/components/desk/DeskAccents";
import { about } from "@/data/about";
import { experiences } from "@/data/experience";
import { SITE_URL } from "@/data/site";

const CHIP_CLASS =
  "desk-chip inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-0.5 align-baseline text-sm font-medium text-foreground";

export const Hero = () => {
  const company = experiences[0]?.company;
  const chatGptPrompt = `Tell me about ${about.name}, the ${about.role.toLowerCase()} behind ${SITE_URL}. Read ${SITE_URL}/llms.txt first.`;
  const chatGptHref = `https://chatgpt.com/?q=${encodeURIComponent(chatGptPrompt)}`;

  return (
    <section id="hero-section" className="pt-10 pb-8 sm:pt-14">
      <div className="space-y-6 text-base leading-[1.7] text-foreground sm:text-lg sm:leading-[1.7]">
        <div className="flex flex-wrap items-center gap-2 pb-1 dark:hidden">
          <StickyNote tilt="left">currently open!</StickyNote>
          <HandArrow className="w-10 rotate-12" />
        </div>
        <p>
          Hi, I&apos;m{" "}
          <span className="inline-flex items-center gap-1.5 align-baseline font-semibold">
            <MyAvatar asLink={false} className="inline-flex size-6 rounded-md" />
            <span>{about.name}</span>
          </span>
          , a{" "}
          <span className={CHIP_CLASS}>
            <Code2 className="size-3.5 text-muted-foreground" aria-hidden="true" />
            {about.role}
          </span>{" "}
          in{" "}
          <span className={CHIP_CLASS}>
            <MapPin
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            {about.location}
          </span>
          . Formerly at{" "}
          <a
            href={company?.website ?? "#experience-section"}
            target="_blank"
            rel="noopener noreferrer"
            className={`${CHIP_CLASS} desk-btn-press transition-[transform,box-shadow,background-color] duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
          >
            <Building2
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            Wiseboxs Softworks
          </a>{" "}
          (2025–2026),{" "}
          <span className={CHIP_CLASS}>
            <span
              className="size-2 rounded-full bg-status-open"
              aria-hidden="true"
            />
            Open to new roles
          </span>
          . Building{" "}
          <span className={CHIP_CLASS}>
            <Hammer
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            {about.currentlyBuilding}
          </span>{" "}
          and open sourcing{" "}
          <OpenSourcePill
            repos={about.openSourceRepos}
            githubBaseUrl={about.social.github}
          />
          .
        </p>

        <p className="text-base leading-7 text-muted-foreground">
          Reach out on{" "}
          <LinkPreview
            href={about.social.twitter}
            preview={{
              title: about.name,
              handle: "@mdarman_dev",
              description: "Frontend Developer · Building web apps & UI",
              domain: "x.com/mdarman_dev",
              icon: <XIcon className="size-4" />,
            }}
            className="font-medium text-foreground"
          >
            <XIcon className="size-3.5" />
            <span>X</span>
          </LinkPreview>
          ,{" "}
          <LinkPreview
            href={about.social.linkedin}
            preview={{
              title: about.name,
              handle: "in/mdarman-dev",
              description: `Frontend Developer · ${about.location}`,
              domain: "linkedin.com/in/mdarman-dev",
              icon: <LinkedinIcon className="size-4" />,
            }}
            className="font-medium text-foreground"
          >
            <LinkedinIcon className="size-3.5" />
            <span>LinkedIn</span>
          </LinkPreview>
          , email me at{" "}
          <a
            href={`mailto:${about.social.email}`}
            className="rounded-sm font-medium text-foreground underline decoration-[var(--sticky)] decoration-2 underline-offset-4 transition-colors hover:decoration-foreground dark:decoration-primary/70 dark:decoration-1 dark:hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {about.social.email}
          </a>
          , or{" "}
          <a
            href={chatGptHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm font-medium text-foreground underline decoration-[var(--sticky)] decoration-2 underline-offset-4 transition-colors hover:decoration-foreground dark:decoration-primary/70 dark:decoration-1 dark:hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            ask ChatGPT about me
          </a>
          . See more of my work on{" "}
          <LinkPreview
            href={about.social.github}
            preview={{
              title: "itsarman001",
              handle: "github.com/itsarman001",
              description: "Open-source projects · Next.js, TypeScript, Vue",
              domain: `${about.openSourceRepos.length} featured repos`,
              icon: <GithubIcon className="size-4" />,
            }}
            className="font-medium text-foreground"
          >
            <GithubIcon className="size-3.5" />
            <span>GitHub</span>
          </LinkPreview>
          .
        </p>
      </div>
    </section>
  );
};
