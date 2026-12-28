import { Suspense } from "react";

import { ContributionLandscape } from "@/components/github-contributions/ContributionLandscape";
import { fetchGithubContributions } from "@/lib/githubStats";

function GithubContributionsFallback() {
  return (
    <div aria-hidden="true" className="space-y-4 animate-pulse">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="h-9 w-56 rounded-md bg-muted" />
          <div className="h-4 w-72 rounded bg-muted" />
        </div>
        <div className="h-8 w-48 rounded-lg bg-muted" />
      </div>
      <div className="aspect-[1120/292] w-full rounded-xl bg-muted/60" />
    </div>
  );
}

async function GithubContributionsContent() {
  const data = await fetchGithubContributions();

  if (!data || data.contributions.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        GitHub activity is temporarily unavailable.
      </p>
    );
  }

  return (
    <ContributionLandscape
      username={data.username}
      contributions={data.contributions}
      totalContributions={data.totalContributions}
    />
  );
}

export const GithubContributions = () => {
  return (
    <section
      id="github-section"
      aria-label="GitHub contributions"
      className="py-10"
    >
      <Suspense fallback={<GithubContributionsFallback />}>
        <GithubContributionsContent />
      </Suspense>
    </section>
  );
};
