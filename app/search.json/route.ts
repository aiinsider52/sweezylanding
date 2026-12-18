import { NextResponse, type NextRequest } from "next/server";
import { AGENT_HEADERS, COUNTRIES, DOC_TYPES, LANGUAGES, parseEnum, searchSite } from "../../lib/agent-search";

export const dynamic = "force-dynamic";

// Full-text search for AI agents: GET /search.json?q=...&type=guide&country=CH&lang=uk&limit=10
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const query = (params.get("q") ?? params.get("query") ?? "").trim().slice(0, 300);
  if (!query) {
    return NextResponse.json(
      { error: "Missing q. Example: /search.json?q=Status S extension&country=CH", docs: "https://www.sweezy.world/openapi.json" },
      { status: 400, headers: AGENT_HEADERS },
    );
  }
  const result = await searchSite({
    query,
    type: parseEnum(params.get("type"), DOC_TYPES),
    country: parseEnum(params.get("country"), COUNTRIES),
    language: parseEnum(params.get("lang") ?? params.get("language"), LANGUAGES),
    limit: Number(params.get("limit") ?? 10),
  });
  return NextResponse.json(result, {
    headers: { ...AGENT_HEADERS, "cache-control": "public, max-age=300, s-maxage=3600" },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: AGENT_HEADERS });
}
