"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { about } from "@/data/about";
import { cn } from "@/lib/utils";

const GALLERY = [
  {
    src: "/avatar.webp",
    alt: "Portrait of Md Arman",
    caption: "Me",
    tilt: -3,
    position: "object-top",
  },
  {
    src: "/kolkata-riverfront-in-colour.webp",
    alt: "Kolkata riverfront",
    caption: "Kolkata riverfront",
    tilt: 3,
  },
  {
    src: "/kolkata-waterfront-vintage-travel-stamp.webp",
    alt: "Kolkata waterfront vintage travel stamp",
    caption: "Kolkata stamp",
    tilt: -2.5,
  },
] as const;

const QUICK_FACTS = [
  { label: "Role", value: about.role },
  { label: "Location", value: about.location },
  { label: "Previously", value: "Wiseboxs Softworks (Jan 2025 – Oct 2026)" },
  {
    label: "Core stack",
    value: "Vue 3, Nuxt 4, React, Next.js, TypeScript, Tailwind CSS",
  },
  {
    label: "Learning",
    value: "SQL, Node.js, PostgreSQL, Prisma, JWT",
  },
] as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function AboutPageContent() {
  const reduceMotion = useReducedMotion();

  return (
    <article className="py-10 space-y-10">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Home
        </Link>
      </div>

      <header className="space-y-3">
        <SectionHeading>about me.</SectionHeading>
        <p className="font-mono text-xs text-muted-foreground">
          {about.role} · {about.location}
        </p>
      </header>

      <div className="grid max-w-xl grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-4 sm:gap-5">
        {GALLERY.map((item, index) => (
          <motion.figure
            key={item.src}
            initial={reduceMotion ? false : { opacity: 0, y: -20, rotate: 0 }}
            animate={{
              opacity: 1,
              y: 0,
              rotate: reduceMotion ? 0 : item.tilt,
            }}
            whileHover={
              reduceMotion ? undefined : { rotate: 0, scale: 1.03, y: -4 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 320,
                    damping: 26,
                    delay: index * 0.08,
                  }
            }
            className="flex flex-col gap-2 bg-transparent"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg shadow-sm">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                sizes="(min-width: 640px) 180px, 40vw"
                className={cn(
                  "object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 motion-reduce:transition-none",
                  "position" in item ? item.position : undefined,
                )}
              />
            </div>
            <figcaption className="text-center font-mono text-[11px] text-muted-foreground">
              {item.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.4, delay: 0.25, ease: EASE_OUT }
        }
        className="max-w-2xl space-y-5 text-base leading-[1.75] text-foreground"
      >
        <p>
          I&apos;m {about.name}, a frontend developer in {about.location}. I
          build SaaS dashboards, internal tools, and interactive web apps with
          Vue, Nuxt, React, Next.js, and TypeScript.
        </p>

        <p className="text-muted-foreground">
          From January 2025 to October 2026, I worked full-time at Wiseboxs
          Softworks on three live products: a project management SaaS, an
          ed-tech platform with student and admin apps, and Krafon, an AI social
          media tool. My work covered responsive UI, REST API integration, state
          management, a virtual-scrolling activity table, a 7-task reporting
          filter panel shipped in one sprint, and fixing a messaging sync bug.
        </p>

        <p className="text-muted-foreground">
          Right now I&apos;m building{" "}
          <strong className="font-medium text-foreground">Crewbase</strong>{" "}
          (Next.js 16, Prisma, PostgreSQL, custom JWT auth, role-based
          dashboards) to learn backend fundamentals. I also made{" "}
          <strong className="font-medium text-foreground">9xm-morning</strong>,
          an ambient living room scene inspired by 9XM-era Indian mornings, and
          I&apos;m building{" "}
          <strong className="font-medium text-foreground">Commitopia</strong>,
          which turns any GitHub profile into a stateless isometric world with
          PixiJS. Notes and experiments live in{" "}
          <a
            href={`${about.social.github}/learning-in-public`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-dotted decoration-zinc-400 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground dark:decoration-zinc-600"
          >
            learning-in-public
          </a>{" "}
          on GitHub.
        </p>
      </motion.div>

      <section aria-labelledby="quick-facts-heading" className="max-w-2xl">
        <h2
          id="quick-facts-heading"
          className="font-heading text-lg font-semibold tracking-tight text-foreground"
        >
          At a glance
        </h2>
        <dl className="mt-3 divide-y divide-border border-y border-border text-sm">
          {QUICK_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="font-medium text-foreground sm:text-right">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <a
          href={`mailto:${about.social.email}`}
          className="desk-chip desk-btn-press inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Email me
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
        <a
          href={about.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="desk-chip desk-btn-press inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <FileText className="size-3.5" aria-hidden="true" />
          View resume
        </a>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Browse projects
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
