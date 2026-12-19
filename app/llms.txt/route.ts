import { about } from "@/data/about";
import { buildLlmsTxt } from "@/lib/agent-markdown";
import { getCurrentAge } from "@/lib/age";

export async function GET() {
  const age = await getCurrentAge(about.birthDate);
  const body = buildLlmsTxt(age);

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
