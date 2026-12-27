import { cacheLife } from "next/cache";

export type RepoStarMap = Record<string, number | null>;

export function extractGitHubOwner(githubUrl: string): string | null {
  try {
    const { pathname } = new URL(githubUrl);
    const segment = pathname.split("/").filter(Boolean)[0];
    return segment || null;
  } catch {
    return null;
  }
}

export async function getRepoStars(
  githubUrl: string,
  repos: readonly string[],
): Promise<RepoStarMap> {
  "use cache";
  cacheLife("hours");

  const result: RepoStarMap = {};
  for (const repo of repos) {
    result[repo] = null;
  }

  const owner = extractGitHubOwner(githubUrl);
  if (!owner || repos.length === 0) {
    return result;
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const settled = await Promise.allSettled(
    repos.map(async (repo) => {
      const response = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
        { headers },
      );

      if (!response.ok) {
        return { repo, stars: null };
      }

      const data = (await response.json()) as { stargazers_count?: unknown };
      const stars =
        typeof data.stargazers_count === "number"
          ? data.stargazers_count
          : null;

      return { repo, stars };
    }),
  );

  for (const entry of settled) {
    if (entry.status === "fulfilled") {
      result[entry.value.repo] = entry.value.stars;
    }
  }

  return result;
}
