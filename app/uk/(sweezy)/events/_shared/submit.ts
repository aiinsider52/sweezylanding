import { SUPPORT_EMAIL } from "../../../../../lib/site/config";

export type SubmitOutcome =
  | { state: "sent" }
  | { state: "invalid"; fields: string[] }
  | { state: "rate_limited" }
  | { state: "fallback" };

export async function postSubmission(type: "event" | "promotion", payload: Record<string, unknown>): Promise<SubmitOutcome> {
  try {
    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type, ...payload }),
    });
    if (response.status === 202 || response.ok) return { state: "sent" };
    if (response.status === 400) {
      const data = (await response.json().catch(() => ({}))) as { fields?: string[] };
      return { state: "invalid", fields: Array.isArray(data.fields) ? data.fields : [] };
    }
    if (response.status === 429) return { state: "rate_limited" };
    return { state: "fallback" };
  } catch {
    return { state: "fallback" };
  }
}

/** Prefilled email so a request still reaches the team when the endpoint is unavailable. */
export function mailtoHref(subject: string, lines: [string, string | undefined | null][]) {
  const body = lines
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== "")
    .map(([label, value]) => `${label}: ${String(value).slice(0, 800)}`)
    .join("\n");
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** YYYY-MM-DDTHH:mm in local time, for datetime-local min values. */
export function localDateTimeValue(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function localDateValue(date: Date) {
  return localDateTimeValue(date).slice(0, 10);
}
