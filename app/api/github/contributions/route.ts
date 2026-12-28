import { NextResponse } from "next/server";

import { fetchGithubContributions } from "@/lib/githubStats";

export async function GET() {
  const data = await fetchGithubContributions();
  if (!data) {
    return NextResponse.json(
      { error: "Unable to load GitHub contributions" },
      { status: 502 },
    );
  }

  return NextResponse.json(data);
}
