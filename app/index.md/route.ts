import { about } from "@/data/about";
import { buildIndexMarkdown } from "@/lib/agent-markdown";
import { getCurrentAge } from "@/lib/age";

export async function GET() {
  const age = await getCurrentAge(about.birthDate);
  const body = buildIndexMarkdown(age);

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      "X-Robots-Tag": "noindex",
    },
  });
}
