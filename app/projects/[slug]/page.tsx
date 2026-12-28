import { Suspense, ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.name,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    ...(project.caseStudy
      ? {}
      : {
          robots: {
            index: false,
            follow: true,
          },
        }),
  };
}

function ProjectDetailFallback() {
  return (
    <div aria-hidden="true" className="space-y-10 animate-pulse">
      <div className="space-y-6">
        <div className="space-y-2.5">
          <div className="h-9 w-48 rounded-md bg-muted" />
          <div className="h-5 w-full max-w-xl rounded-md bg-muted" />
          <div className="h-5 w-3/4 max-w-md rounded-md bg-muted" />
        </div>
        <div className="divide-y divide-border border-y border-border">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="flex items-center justify-between py-2.5">
              <div className="h-4 w-16 rounded bg-muted" />
              <div className="h-4 w-28 rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: PageProps<"/projects/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);

  if (!project) {
    notFound();
  }

  const externalLinks = [
    { label: "Landing", href: project.links.landing },
    { label: "Visit Live", href: project.links.live },
    { label: "Source", href: project.links.source },
  ].filter((item) => item.href);

  const sections = project.caseStudy
    ? [
        { heading: "Overview", body: project.caseStudy.overview },
        { heading: "What I made", body: project.caseStudy.whatIMade },
        { heading: "Implementation", body: project.caseStudy.implementation },
        { heading: "Outcome and learnings", body: project.caseStudy.outcome },
      ]
    : [];

  return (
    <ViewTransition name={`project-${project.id}`}>
      <div className="space-y-10">
        <header className="space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                {project.name}
              </h1>
              {project.status ? (
                <span className="rounded bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
                  {project.status}
                </span>
              ) : null}
            </div>
            <p className="text-base leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </div>

          <dl className="divide-y divide-border border-y border-border text-sm">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted-foreground">Role</dt>
              <dd className="font-medium text-foreground">{project.role}</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted-foreground">Type</dt>
              <dd className="font-medium text-foreground">{project.type}</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted-foreground">Year</dt>
              <dd className="font-mono text-foreground">{project.year}</dd>
            </div>
            {externalLinks.length > 0 ? (
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-muted-foreground">Links</dt>
                <dd className="flex items-center gap-3">
                  {externalLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm font-medium text-foreground underline decoration-[var(--sticky)] decoration-2 underline-offset-4 hover:decoration-foreground dark:decoration-primary/70 dark:decoration-1 dark:hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </dd>
              </div>
            ) : null}
          </dl>

          {project.images.length > 0 ? (
            <div className="desk-card-static overflow-hidden rounded-xl border border-border bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.images[0]}
                alt={`${project.name} showcase`}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          ) : null}
        </header>

        <div className="space-y-8">
          {sections.map((section) => (
            <section
              key={section.heading}
              className="space-y-2 border-t border-border pt-6"
            >
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              <p className="text-sm leading-7 text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}

          {project.features.length > 0 ? (
            <section className="space-y-3 border-t border-border pt-6">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Highlights
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="space-y-3 border-t border-border pt-6">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Stack
            </h2>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="desk-chip rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </ViewTransition>
  );
}

export default function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <article className="py-10 space-y-10">
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Projects
        </Link>
      </div>

      <Suspense fallback={<ProjectDetailFallback />}>
        <ProjectDetailContent params={params} />
      </Suspense>
    </article>
  );
}
