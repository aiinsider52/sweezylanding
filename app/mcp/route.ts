import { NextResponse, type NextRequest } from "next/server";
import { AGENT_HEADERS, COUNTRIES, DOC_TYPES, LANGUAGES, fetchDoc, parseEnum, searchSite } from "../../lib/agent-search";

export const dynamic = "force-dynamic";

/**
 * Read-only MCP server (Streamable HTTP transport, stateless, JSON responses).
 * Tools: `search` and `fetch`, shaped like the search/fetch pair that ChatGPT connectors
 * and deep-research agents expect. Add it to a client as https://www.sweezy.world/mcp.
 */

const SUPPORTED_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

const SERVER_INFO = {
  name: "sweezy",
  title: "Sweezy — life in Switzerland, Germany and Austria",
  version: "1.0.0",
};

const INSTRUCTIONS =
  "Search Sweezy's practical guides for newcomers and Ukrainians in Switzerland (CH), Germany (DE) and Austria (AT): " +
  "Status S and §24 protection, registration, migration offices by canton, insurance, housing, work, taxes, places, " +
  "Ukrainian services and community events. Content is in Ukrainian (uk), English (en) and German (de). " +
  "Call search first, then fetch for full text. Cite the url of each document. Sweezy is a secondary guide, " +
  "not an authority: point users to the official sources listed in the text for personal decisions.";

const TOOLS = [
  {
    name: "search",
    title: "Search Sweezy",
    description:
      "Full-text search across Sweezy articles, Ukrainian guides, canton guides, places, tools, Ukrainian services and upcoming events. " +
      "Queries work in Ukrainian, English or German. Returns ids, titles, urls and short summaries.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "What to look for, e.g. \"продовження статусу S\" or \"Migrationsamt Fribourg\"." },
        type: { type: "string", enum: [...DOC_TYPES], description: "Only this kind of document." },
        country: { type: "string", enum: [...COUNTRIES], description: "Only documents for this country (plus ones that cover all of DACH)." },
        language: { type: "string", enum: [...LANGUAGES], description: "Only documents in this language." },
        limit: { type: "integer", minimum: 1, maximum: 25, default: 10 },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "fetch",
    title: "Fetch a Sweezy document",
    description: "Full text (Markdown) and metadata of one document, by an id returned from search.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string", description: "Document id from search, e.g. guide:<slug>." } },
      required: ["id"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

type JsonRpcRequest = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };

const ok = (id: JsonRpcRequest["id"], result: unknown) => ({ jsonrpc: "2.0", id: id ?? null, result });
const fail = (id: JsonRpcRequest["id"], code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

function textResult(payload: unknown, isError = false) {
  return {
    content: [{ type: "text", text: JSON.stringify(payload) }],
    structuredContent: payload,
    ...(isError ? { isError: true } : {}),
  };
}

async function callTool(name: unknown, args: Record<string, unknown>) {
  if (name === "search") {
    const query = typeof args.query === "string" ? args.query.trim().slice(0, 300) : "";
    if (!query) return textResult({ error: "query is required" }, true);
    const result = await searchSite({
      query,
      type: parseEnum(args.type, DOC_TYPES),
      country: parseEnum(args.country, COUNTRIES),
      language: parseEnum(args.language, LANGUAGES),
      limit: Number(args.limit ?? 10),
    });
    return textResult(result);
  }
  if (name === "fetch") {
    const id = typeof args.id === "string" ? args.id.trim() : "";
    const doc = id ? await fetchDoc(id) : null;
    if (!doc) return textResult({ error: `No document with id ${id || "(empty)"}` }, true);
    const { text, ...metadata } = doc;
    return textResult({ id: doc.id, title: doc.title, url: doc.url, text, metadata });
  }
  return null;
}

async function handle(message: JsonRpcRequest) {
  const { id, method, params = {} } = message;
  const isNotification = id === undefined;
  if (message.jsonrpc !== "2.0" || typeof method !== "string") {
    return isNotification ? null : fail(id, -32600, "Invalid Request");
  }
  if (isNotification) return null;

  switch (method) {
    case "initialize": {
      const requested = typeof params.protocolVersion === "string" ? params.protocolVersion : "";
      return ok(id, {
        protocolVersion: SUPPORTED_VERSIONS.includes(requested) ? requested : SUPPORTED_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      });
    }
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools: TOOLS });
    case "tools/call": {
      const args = (params.arguments && typeof params.arguments === "object" ? params.arguments : {}) as Record<string, unknown>;
      const result = await callTool(params.name, args);
      return result ? ok(id, result) : fail(id, -32602, `Unknown tool: ${String(params.name)}`);
    }
    default:
      return fail(id, -32601, `Method not found: ${method}`);
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(fail(null, -32700, "Parse error"), { status: 400, headers: AGENT_HEADERS });
  }

  const messages = Array.isArray(body) ? body : [body];
  if (!messages.length || messages.length > 20) {
    return NextResponse.json(fail(null, -32600, "Invalid Request"), { status: 400, headers: AGENT_HEADERS });
  }
  const responses = (await Promise.all(messages.map((m) => handle((m ?? {}) as JsonRpcRequest)))).filter(Boolean);
  if (!responses.length) return new Response(null, { status: 202, headers: AGENT_HEADERS });
  return NextResponse.json(Array.isArray(body) ? responses : responses[0], {
    headers: { ...AGENT_HEADERS, "cache-control": "no-store" },
  });
}

// No server-initiated stream and no sessions: GET and DELETE are not offered.
export function GET() {
  return NextResponse.json(
    { name: SERVER_INFO.name, transport: "streamable-http", endpoint: "https://www.sweezy.world/mcp", tools: TOOLS.map((t) => t.name), note: "POST JSON-RPC 2.0 messages to this URL." },
    { status: 405, headers: { ...AGENT_HEADERS, allow: "POST, OPTIONS" } },
  );
}

export function DELETE() {
  return new Response(null, { status: 405, headers: { ...AGENT_HEADERS, allow: "POST, OPTIONS" } });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: AGENT_HEADERS });
}
