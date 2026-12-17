import { cache } from "react";
import snapshot from "../../data/site/guides-snapshot.json";
import { API_BASE, type CountryCode } from "./config";

export type Guide = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  content: string;
  category: string;
  country_code: CountryCode;
  subdivision_codes: string[];
  language: string;
  image_url: string | null;
  source_url: string | null;
  source_title: string | null;
  verified_at: string | null;
  valid_from: string | null;
  valid_until: string | null;
};

const COUNTRY_CODES: CountryCode[] = ["CH", "DE", "AT"];
const REVALIDATE_SECONDS = 3600;

export const CATEGORY_LABELS: Record<string, string> = {
  arrival: "Перші дні",
  documents: "Документи",
  residence: "Статус і дозволи",
  housing: "Житло",
  work: "Робота",
  finance: "Фінанси",
  banking: "Банки",
  insurance: "Страхування",
  health: "Медицина",
  healthcare: "Медицина",
  education: "Освіта",
  family: "Сім'я і діти",
  integration: "Інтеграція",
  legal: "Право",
  emergency: "Екстрені ситуації",
  transport: "Транспорт",
  lifestyle: "Дозвілля",
  digital: "Онлайн-сервіси",
  support: "Допомога",
};

export function categoryLabel(category: string) {
  return CATEGORY_LABELS[category] ?? "Гайд";
}

/** Order used for country hubs: start-up topics first. */
export const CATEGORY_ORDER = [
  "arrival",
  "documents",
  "residence",
  "insurance",
  "health",
  "healthcare",
  "housing",
  "work",
  "finance",
  "banking",
  "family",
  "education",
  "integration",
  "legal",
  "transport",
  "digital",
  "support",
  "emergency",
  "lifestyle",
];

function normalize(raw: Partial<Guide> & Record<string, unknown>): Guide | null {
  if (!raw.slug || !raw.title || typeof raw.content !== "string") return null;
  const country = String(raw.country_code ?? "CH").toUpperCase() as CountryCode;
  if (!COUNTRY_CODES.includes(country)) return null;
  return {
    id: String(raw.id ?? raw.slug),
    slug: String(raw.slug),
    title: String(raw.title).trim(),
    description: raw.description ? String(raw.description).trim() : null,
    content: raw.content,
    category: String(raw.category ?? "documents"),
    country_code: country,
    subdivision_codes: Array.isArray(raw.subdivision_codes) ? raw.subdivision_codes.map(String) : [],
    language: String(raw.language ?? "uk"),
    image_url: raw.image_url ? String(raw.image_url) : null,
    source_url: raw.source_url ? String(raw.source_url) : null,
    source_title: raw.source_title ? String(raw.source_title) : null,
    verified_at: raw.verified_at ? String(raw.verified_at) : null,
    valid_from: raw.valid_from ? String(raw.valid_from) : null,
    valid_until: raw.valid_until ? String(raw.valid_until) : null,
  };
}

const SNAPSHOT: Guide[] = (snapshot as Array<Record<string, unknown>>)
  .map((item) => normalize(item as Partial<Guide> & Record<string, unknown>))
  .filter((item): item is Guide => item !== null);

async function fetchCountry(code: CountryCode): Promise<Guide[] | null> {
  try {
    const response = await fetch(`${API_BASE}/guides/?country_code=${code}&limit=500`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["guides"] },
      signal: AbortSignal.timeout(12000),
      headers: { accept: "application/json" },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as unknown;
    if (!Array.isArray(data)) return null;
    const guides = data
      .map((item) => normalize(item as Partial<Guide> & Record<string, unknown>))
      .filter((item): item is Guide => item !== null && item.country_code === code);
    return guides.length ? guides : null;
  } catch {
    return null;
  }
}

/** Every published guide from the API, falling back per country to the committed snapshot. */
export const getAllGuides = cache(async (): Promise<Guide[]> => {
  const results = await Promise.all(COUNTRY_CODES.map(fetchCountry));
  return COUNTRY_CODES.flatMap((code, index) => results[index] ?? SNAPSHOT.filter((guide) => guide.country_code === code));
});

const CYRILLIC = /[А-Яа-яІіЇїЄєҐґ]/;

/** Some API entries are English or German copies labelled `uk`; keep them reachable but out of listings and the index. */
export function isUkrainianGuide(guide: Guide) {
  return CYRILLIC.test(guide.title);
}

/** Guides for listings: Ukrainian only, first occurrence of a duplicated title wins. */
export const getListedGuides = cache(async (country?: CountryCode) => {
  const seen = new Set<string>();
  return (await getAllGuides()).filter((guide) => {
    if (country && guide.country_code !== country) return false;
    if (!isUkrainianGuide(guide)) return false;
    const key = `${guide.country_code}:${guide.title.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
});

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  const all = await getAllGuides();
  const found = all.find((guide) => guide.slug === slug);
  if (found) return found;
  try {
    const response = await fetch(`${API_BASE}/guides/slug/${encodeURIComponent(slug)}`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["guides"] },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) return null;
    return normalize((await response.json()) as Partial<Guide> & Record<string, unknown>);
  } catch {
    return null;
  }
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The iOS app shares https://sweezy.app/guide/<id>; resolve ids to the canonical slug. */
export async function getGuideById(value: string): Promise<Guide | null> {
  if (!UUID.test(value)) return null;
  const all = await getAllGuides();
  return all.find((guide) => guide.id.toLowerCase() === value.toLowerCase()) ?? null;
}

/** Most recently verified first; unverified guides keep API order after them. */
export function sortByFreshness(guides: Guide[]) {
  return [...guides].sort((a, b) => {
    const at = a.verified_at ? Date.parse(a.verified_at) : 0;
    const bt = b.verified_at ? Date.parse(b.verified_at) : 0;
    return bt - at;
  });
}

export function guideExcerpt(guide: Guide, max = 160) {
  const base = guide.description?.trim() || stripMarkdown(guide.content).slice(0, max * 2);
  return base.length > max ? `${base.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : base;
}

export function stripMarkdown(markdown: string) {
  return markdown
    .replace(/^#+\s.*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#|-]+/g, " ")
    .replace(/\[ \]|\[x\]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Drop the leading H1 (the page renders its own) and demote remaining H1s. */
export function prepareGuideMarkdown(markdown: string) {
  const withoutLead = markdown.replace(/^\s*#\s+[^\n]*\n+/, "");
  return withoutLead.replace(/^#\s+/gm, "## ");
}

export function groupByCategory(guides: Guide[]) {
  const groups = new Map<string, Guide[]>();
  for (const guide of guides) {
    const key = guide.category;
    groups.set(key, [...(groups.get(key) ?? []), guide]);
  }
  return Array.from(groups.entries()).sort(
    ([a], [b]) => (CATEGORY_ORDER.indexOf(a) + 1 || 99) - (CATEGORY_ORDER.indexOf(b) + 1 || 99),
  );
}

export function sourceHost(url: string | null) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/** National portals shown on every guide, next to the guide's own source. Homepages only. */
export const OFFICIAL_PORTALS: Record<CountryCode, Array<{ name: string; url: string }>> = {
  CH: [
    { name: "ch.ch — портал Конфедерації", url: "https://www.ch.ch/en/" },
    { name: "SEM — Державний секретаріат з міграції", url: "https://www.sem.admin.ch/" },
  ],
  DE: [
    { name: "Germany4Ukraine — портал уряду Німеччини", url: "https://www.germany4ukraine.de/" },
    { name: "Make it in Germany", url: "https://www.make-it-in-germany.com/" },
  ],
  AT: [
    { name: "oesterreich.gv.at — портал держслужб", url: "https://www.oesterreich.gv.at/" },
    { name: "BBU — Федеральне агентство з питань притулку", url: "https://www.bbu.gv.at/" },
  ],
};
