import { isBot, validateEvent, validatePromotion } from "../../../lib/site/submissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 8 * 1024;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

/** Same-origin check, mirrors app/api/events/route.ts (Next may report localhost in request.url). */
function expectedOrigin(request: Request): string | null {
  const url = new URL(request.url);
  const host = request.headers.get("host");
  if (!host) return url.origin;
  try {
    const publicUrl = new URL(`${url.protocol}//${host}`);
    if (publicUrl.host.toLowerCase() !== host.toLowerCase() || publicUrl.pathname !== "/") return null;
    return publicUrl.origin;
  } catch {
    return null;
  }
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    hits.forEach((times, entry) => {
      if (!times.some((time) => now - time < RATE_WINDOW_MS)) hits.delete(entry);
    });
  }
  return false;
}

async function readBody(request: Request): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export async function POST(request: Request) {
  const origin = expectedOrigin(request);
  if (!origin || request.headers.get("origin") !== origin) return json({ error: "forbidden" }, 403);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES) return json({ error: "too_large" }, 413);

  const body = await readBody(request);
  if (body === null) return json({ error: "too_large" }, 413);

  let raw: unknown;
  try {
    raw = JSON.parse(body);
  } catch {
    return json({ error: "invalid_json" }, 400);
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return json({ error: "invalid" }, 400);
  const data = raw as Record<string, unknown>;

  // Honeypot: answer like a success so bots do not adapt, forward nothing.
  if (isBot(data)) return json({ ok: true }, 202);

  if (rateLimited(clientKey(request))) return json({ error: "rate_limited" }, 429);

  const type = data.type;
  if (type !== "event" && type !== "promotion") return json({ error: "invalid", fields: ["type"] }, 400);
  const result = type === "event" ? validateEvent(data) : validatePromotion(data);
  if (!result.ok) return json({ error: "invalid", fields: result.fields }, 400);

  const webhook = process.env.SUBMISSIONS_WEBHOOK_URL?.trim();
  if (!webhook) return json({ error: "not_configured" }, 503);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const headers: Record<string, string> = { "content-type": "application/json" };
    const secret = process.env.SUBMISSIONS_WEBHOOK_SECRET?.trim();
    if (secret) headers.authorization = `Bearer ${secret}`;
    const response = await fetch(webhook, {
      method: "POST",
      headers,
      body: JSON.stringify({ type, submitted_at: new Date().toISOString(), source: "sweezy-site", payload: result.value }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) {
      console.warn("[submissions] webhook rejected", JSON.stringify({ type, status: response.status }));
      return json({ error: "upstream" }, 502);
    }
    return json({ ok: true }, 202);
  } catch {
    console.warn("[submissions] webhook unreachable", JSON.stringify({ type }));
    return json({ error: "upstream" }, 502);
  } finally {
    clearTimeout(timer);
  }
}
