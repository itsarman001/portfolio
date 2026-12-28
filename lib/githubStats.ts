import { cacheLife } from "next/cache";

import { about } from "@/data/about";
import { extractGitHubOwner } from "@/lib/github";
import { parseGithubCalendar } from "@/lib/githubCalendar";

export interface ContributionDay {
  date: string;
  count: number;
}

export interface GithubContributionsResult {
  username: string;
  contributions: ContributionDay[];
  totalContributions: number;
  source: "graphql" | "public";
}

const GRAPHQL_QUERY = `
  query($userName: String!) {
    user(login: $userName) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
    }
  }
`;

export async function fetchGithubContributions(
  githubUrl: string = about.social.github,
): Promise<GithubContributionsResult | null> {
  "use cache";
  cacheLife("hours");

  const username = extractGitHubOwner(githubUrl);
  if (!username) return null;

  const token = process.env.GITHUB_TOKEN;
  if (token) {
    try {
      const gqlRes = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "User-Agent": "portfolio-site",
        },
        body: JSON.stringify({
          query: GRAPHQL_QUERY,
          variables: { userName: username },
        }),
      });

      if (gqlRes.ok) {
        const json = (await gqlRes.json()) as {
          data?: {
            user?: {
              contributionsCollection?: {
                contributionCalendar?: {
                  totalContributions: number;
                  weeks: Array<{
                    contributionDays: Array<{
                      contributionCount: number;
                      date: string;
                    }>;
                  }>;
                };
              };
            };
          };
        };

        const calendar =
          json.data?.user?.contributionsCollection?.contributionCalendar;
        if (calendar?.weeks?.length) {
          const contributions = calendar.weeks.flatMap((week) =>
            week.contributionDays.map((day) => ({
              date: day.date,
              count: day.contributionCount,
            })),
          );

          return {
            username,
            contributions,
            totalContributions: calendar.totalContributions,
            source: "graphql",
          };
        }
      }
    } catch {
      // Fall back to public contributions calendar HTML below.
    }
  }

  try {
    const scrapeRes = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        headers: { "User-Agent": "portfolio-site" },
      },
    );

    if (!scrapeRes.ok) return null;

    const contributions = parseGithubCalendar(await scrapeRes.text());
    return {
      username,
      contributions,
      totalContributions: contributions.reduce((sum, d) => sum + d.count, 0),
      source: "public",
    };
  } catch {
    return null;
  }
}
