"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronsUpDown, Star } from "lucide-react";
import { useReducedMotion } from "motion/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface OpenSourcePillProps {
  repos: readonly string[];
  githubBaseUrl: string;
}

const CYCLE_INTERVAL_MS = 3000;

export function OpenSourcePill({ repos, githubBaseUrl }: OpenSourcePillProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || menuOpen || paused || repos.length <= 1) return;

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % repos.length);
    }, CYCLE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [reduceMotion, menuOpen, paused, repos.length]);

  const activeRepo = repos[index] ?? repos[0];
  const baseUrl = githubBaseUrl.replace(/\/$/, "");

  return (
    <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
      <DropdownMenuTrigger
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-label={`Open-source repositories (showing ${activeRepo})`}
        className="desk-chip desk-btn-press inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 align-baseline font-mono text-xs text-foreground transition-[transform,box-shadow,background-color] duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:bg-muted"
      >
        <span>{activeRepo}</span>
        <Star className="size-3 text-muted-foreground" aria-hidden="true" />
        <ChevronsUpDown
          className="size-3 text-muted-foreground"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="desk-card-static w-64">
        {repos.map((repo, idx) => (
          <DropdownMenuItem
            key={repo}
            onClick={() => setIndex(idx)}
            render={
              <a
                href={`${baseUrl}/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between gap-2 font-mono text-xs"
              />
            }
          >
            <span className="truncate">{repo}</span>
            <ArrowUpRight
              className="size-3.5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
