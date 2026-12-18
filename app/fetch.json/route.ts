import { NextResponse, type NextRequest } from "next/server";
import { AGENT_HEADERS, fetchDoc } from "../../lib/agent-search";

export const dynamic = "force-dynamic";

// Full text of one search result: GET /fetch.json?id=guide:<slug>
export async function GET(request: NextRequest) {
  const id = (request.nextUrl.searchParams.get("id") ?? "").trim();
  if (!id) {
    return NextResponse.json({ error: "Missing id. Use an id returned by /search.json." }, { status: 400, headers: AGENT_HEADERS });
  }
  const doc = await fetchDoc(id);
  if (!doc) return NextResponse.json({ error: `No document with id ${id}` }, { status: 404, headers: AGENT_HEADERS });
  return NextResponse.json(doc, {
    headers: { ...AGENT_HEADERS, "cache-control": "public, max-age=300, s-maxage=3600" },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: AGENT_HEADERS });
}
