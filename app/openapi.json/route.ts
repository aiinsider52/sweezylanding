import { BASE_URL } from "../../lib/alternates";
import { COUNTRIES, DOC_TYPES, LANGUAGES } from "../../lib/agent-search";

export const dynamic = "force-static";

const resultSchema = {
  type: "object",
  properties: {
    id: { type: "string", description: "Pass to /fetch.json for the full text." },
    type: { type: "string", enum: [...DOC_TYPES] },
    title: { type: "string" },
    url: { type: "string", format: "uri", description: "Canonical page to cite." },
    summary: { type: "string" },
    language: { type: "string", enum: [...LANGUAGES] },
    country: { type: ["string", "null"], enum: [...COUNTRIES, null] },
    updated: { type: ["string", "null"], description: "Last update or source check, when known." },
  },
  required: ["id", "type", "title", "url", "summary", "language"],
};

const spec = {
  openapi: "3.1.0",
  info: {
    title: "Sweezy search for agents",
    version: "1.0.0",
    description:
      "Read-only search over Sweezy's guides for newcomers and Ukrainians in Switzerland, Germany and Austria. " +
      "No key needed. Also available as an MCP server at " + `${BASE_URL}/mcp` + " (tools: search, fetch). " +
      "Sweezy is a secondary guide, not an authority; cite the url and point users to the official sources in the text.",
  },
  servers: [{ url: BASE_URL }],
  paths: {
    "/search.json": {
      get: {
        operationId: "searchSweezy",
        summary: "Search articles, guides, canton guides, places, tools, services and events",
        parameters: [
          { name: "q", in: "query", required: true, schema: { type: "string", maxLength: 300 }, description: "Query in Ukrainian, English or German." },
          { name: "type", in: "query", schema: { type: "string", enum: [...DOC_TYPES] } },
          { name: "country", in: "query", schema: { type: "string", enum: [...COUNTRIES] } },
          { name: "lang", in: "query", schema: { type: "string", enum: [...LANGUAGES] } },
          { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 25, default: 10 } },
        ],
        responses: {
          "200": {
            description: "Ranked results",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    query: { type: "string" },
                    total: { type: "integer" },
                    results: { type: "array", items: { ...resultSchema, properties: { ...resultSchema.properties, score: { type: "number" } } } },
                  },
                },
              },
            },
          },
          "400": { description: "Missing q" },
        },
      },
    },
    "/fetch.json": {
      get: {
        operationId: "fetchSweezyDocument",
        summary: "Full text of one document by id",
        parameters: [{ name: "id", in: "query", required: true, schema: { type: "string" } }],
        responses: {
          "200": {
            description: "Document",
            content: {
              "application/json": {
                schema: { ...resultSchema, properties: { ...resultSchema.properties, text: { type: "string", description: "Markdown" } } },
              },
            },
          },
          "404": { description: "Unknown id" },
        },
      },
    },
  },
};

export function GET() {
  return new Response(JSON.stringify(spec, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
