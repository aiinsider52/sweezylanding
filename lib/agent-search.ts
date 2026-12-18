/**
 * Site search for AI agents and crawlers: one in-memory index over articles, Ukrainian guides,
 * canton guides, places, tools, Ukrainian services and upcoming events. Served as JSON at
 * /search.json and /fetch.json and as tools of the MCP server at /mcp.
 */
import { indexablePosts, mdxToMarkdown, postUrl } from "./agent-content";
import { BASE_URL } from "./alternates";
import { getAllGuides, isUkrainianGuide, categoryLabel as guideCategoryLabel } from "./site/guides";
import { getAllEvents, categoryLabel as eventCategoryLabel } from "./site/events";
import { TOOLS } from "./site/tools-list";
import { cantons } from "../data/cantons";
import { RICH_CANTONS } from "../data/canton-rich-content";
import { travelDestinations } from "../data/travel-destinations";
import { ukrainianServices, servicePath } from "../data/ukrainian-services";
import { DACH_TOPICS, REVIEWED_AT, guideSources, topicHref } from "../data/dach";
import { getDachGuide } from "./dach-guides";
import { CITY_SLUGS, cityPath, dachCities } from "./dach-cities";

export const DOC_TYPES = ["article", "guide", "canton", "place", "tool", "service", "event"] as const;
export type DocType = (typeof DOC_TYPES)[number];
export const COUNTRIES = ["CH", "DE", "AT"] as const;
export type Country = (typeof COUNTRIES)[number];
export const LANGUAGES = ["uk", "en", "de"] as const;
export type Language = (typeof LANGUAGES)[number];

export type AgentDoc = {
  id: string;
  type: DocType;
  title: string;
  url: string;
  summary: string;
  language: Language;
  country: Country | null;
  updated: string | null;
  /** Full readable text (Markdown) returned by fetch. */
  text: string;
};

export type SearchResult = Omit<AgentDoc, "text"> & { score: number };

export type SearchParams = {
  query: string;
  type?: DocType | null;
  country?: Country | null;
  language?: Language | null;
  limit?: number;
};

const MAX_LIMIT = 25;
const INDEX_TTL_MS = 60 * 60 * 1000;

/* ---------- Text normalisation ---------- */

/** Lowercase, strip diacritics (Zürich → zurich), ß → ss, apostrophes removed (Під'їзд → підїзд). */
export function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/ё/g, "е")
    .normalize("NFKD")
    .replace(/[\u0300-\u0302\u0304-\u036f]/g, "")
    .normalize("NFC")
    .replace(/['’ʼ`]/g, "");
}

// Built with the RegExp constructor: the project's TS target predates the literal u flag.
const TOKEN = new RegExp("[\\p{L}\\p{N}]+", "gu");

export function tokenize(value: string) {
  return normalize(value).match(TOKEN) ?? [];
}

/** Rough stem so Ukrainian and German inflections still match (документи ~ документів, Versicherung ~ Versicherungen). */
function stem(token: string) {
  if (token.length <= 4) return token;
  return token.slice(0, Math.max(4, token.length - 2));
}

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "how", "what", "in", "of", "to", "a", "an", "is", "on", "my",
  "und", "der", "die", "das", "mit", "fur", "wie", "ist", "ein", "eine", "im", "zu", "von",
  "і", "й", "та", "в", "у", "на", "до", "з", "із", "як", "що", "для", "по", "це", "чи", "або",
]);

type IndexedDoc = AgentDoc & { titleTokens: string[]; summaryTokens: string[]; bodyTokens: Set<string>; bodyList: string[] };

function indexDoc(doc: AgentDoc): IndexedDoc {
  return {
    ...doc,
    titleTokens: tokenize(doc.title),
    // URL slugs carry German and English terms (e.g. /uk/guide/haftpflichtversicherung) for Ukrainian pages.
    summaryTokens: tokenize(`${doc.summary} ${doc.url.replace(/^https?:\/\/[^/]+/, "").replace(/[-/]/g, " ")}`),
    bodyTokens: new Set(tokenize(doc.text)),
    bodyList: Array.from(new Set(tokenize(doc.text))),
  };
}

function plain(markdown: string) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function excerpt(text: string, max = 240) {
  const value = plain(text);
  return value.length > max ? `${value.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : value;
}

/* ---------- Sources ---------- */

const DACH_WIDE = /DACH|Німеччин|Австрі|Germany|Austria|Deutschland|Österreich/i;

async function articleDocs(): Promise<AgentDoc[]> {
  const posts = await indexablePosts();
  return posts.map((post) => {
    const f = post.frontmatter;
    const sources = f.officialSources?.length
      ? `\n\nOfficial sources:\n${f.officialSources.map((s) => `- ${s.name}: ${s.url}`).join("\n")}`
      : "";
    const answer = f.summaryAnswer ? `Short answer: ${f.summaryAnswer}\n\n` : "";
    return {
      id: `article:${post.locale}:${post.slug}`,
      type: "article" as const,
      title: f.title,
      url: postUrl(post),
      summary: f.summaryAnswer || f.description,
      language: post.locale,
      // The journal is Swiss by default; articles that also cover Germany or Austria stay unscoped.
      country: DACH_WIDE.test(`${f.title} ${f.description} ${f.appliesTo ?? ""}`) ? null : ("CH" as const),
      updated: f.updatedAt ?? f.reviewedAt ?? f.publishedAt ?? null,
      text: `${answer}${f.description}\n\n${mdxToMarkdown(post.content)}${sources}`,
    };
  });
}

async function guideDocs(): Promise<AgentDoc[]> {
  const guides = await getAllGuides();
  const seen = new Set<string>();
  return guides
    .filter((guide) => {
      if (!isUkrainianGuide(guide) || seen.has(guide.slug)) return false;
      seen.add(guide.slug);
      return true;
    })
    .map((guide) => {
      const source = guide.source_url ? `\n\nOfficial source: ${guide.source_title ?? guide.source_url} — ${guide.source_url}` : "";
      return {
        id: `guide:${guide.slug}`,
        type: "guide" as const,
        title: guide.title,
        url: `${BASE_URL}/uk/guide/${guide.slug}`,
        summary: guide.description?.trim() || excerpt(guide.content),
        language: "uk" as const,
        country: guide.country_code,
        updated: guide.verified_at,
        text: `Category: ${guideCategoryLabel(guide.category)}\n\n${guide.content}${source}`,
      };
    });
}

function cantonDocs(): AgentDoc[] {
  return cantons.flatMap((canton) => {
    const rich = RICH_CANTONS[canton.slug];
    return (["en", "uk", "de"] as const).map((locale) => {
      const name = locale === "uk" ? canton.nameUk : locale === "de" ? canton.nameDe : canton.name;
      const region = locale === "uk" ? canton.languageRegionUk : locale === "de" ? canton.languageRegionDe : canton.languageRegion;
      const copy = rich && locale !== "de" ? rich[locale] : null;
      const lines = [
        `Canton: ${canton.name} (${canton.nameDe}, ${canton.nameUk})`,
        `Capital: ${canton.capital}`,
        `Language region: ${region}`,
      ];
      if (copy) {
        lines.push(
          "",
          copy.intro,
          "",
          `${copy.sectionRegistration}: ${copy.registrationLead}`,
          `${copy.registrationOfficeName} — ${copy.registrationOfficeAddress} — ${copy.registrationOfficeWebsite}`,
          `${copy.requiredDocs}: ${copy.registrationDocs.join("; ")}`,
          "",
          `${copy.sectionPermit}: ${copy.permitLead}`,
          copy.permitStatusSNote ?? "",
          "",
          `${copy.sectionHealth}: ${copy.healthPremium}. ${copy.healthSubsidyInfo}`,
          `${copy.sectionHousing}: ${copy.housingAvgRent}. ${copy.housingAidInfo}`,
          "",
          `${copy.sectionContacts}:`,
          ...rich!.contacts.map((c) => `- ${c.office}, ${c.address}, ${c.phone}, ${c.website}`),
          "",
          ...copy.faq.map((item) => `Q: ${item.q}\nA: ${item.a}`),
        );
      }
      const summary = copy?.summaryAnswer
        ?? copy?.metaDescription
        ?? (locale === "uk"
          ? `Переїзд у кантон ${name}: реєстрація, міграційна служба, страхування, житло.`
          : locale === "de"
            ? `Umzug in den Kanton ${name}: Anmeldung, Migrationsamt, Versicherung, Wohnen.`
            : `Moving to the canton of ${name}: registration, migration office, insurance, housing.`);
      return {
        id: `canton:${locale}:${canton.slug}`,
        type: "canton" as const,
        title: copy?.h1 ?? (locale === "uk" ? `Кантон ${name}` : locale === "de" ? `Kanton ${name}` : `Canton of ${name}`),
        url: `${BASE_URL}/${locale}/guides/${canton.slug}`,
        summary,
        language: locale,
        country: "CH" as const,
        updated: copy?.reviewedAt ?? null,
        text: lines.filter((line) => line !== undefined).join("\n"),
      };
    });
  });
}

const DACH_CODES = { germany: "DE", austria: "AT" } as const;
const LOCALES = ["uk", "en", "de"] as const;

/** Germany and Austria topic guides (registration, work, business) and city guides. */
function dachDocs(): AgentDoc[] {
  const topics = (["germany", "austria"] as const).flatMap((country) =>
    DACH_TOPICS.flatMap((topic) =>
      LOCALES.map((locale) => {
        const guide = getDachGuide(country, topic, locale);
        return {
          id: `dach:${locale}:${country}:${topic}`,
          type: "guide" as const,
          title: guide.title,
          url: `${BASE_URL}${topicHref(locale, country, topic)}`,
          summary: guide.summary,
          language: locale,
          country: DACH_CODES[country],
          updated: REVIEWED_AT,
          text: [
            guide.description,
            guide.appliesTo,
            ...guide.sections.map((section) => `## ${section.title}\n\n${section.body}${section.checklist.length ? `\n${section.checklist.map((item) => `- ${item}`).join("\n")}` : ""}`),
            ...guide.faq.map((item) => `Q: ${item.q}\nA: ${item.a}`),
            `Official sources:\n${guideSources[country][topic].map((source) => `- ${source.name}: ${source.url}`).join("\n")}`,
          ].join("\n\n"),
        };
      }),
    ),
  );
  const cities = CITY_SLUGS.flatMap((slug) => {
    const city = dachCities[slug];
    return LOCALES.map((locale) => ({
      id: `city:${locale}:${slug}`,
      type: "guide" as const,
      title: city.title[locale],
      url: `${BASE_URL}${cityPath(locale, slug)}`,
      summary: city.summary[locale],
      language: locale,
      country: DACH_CODES[city.country],
      updated: city.reviewedAt,
      text: [
        `${city.name.en} / ${city.name.de} / ${city.name.uk}`,
        city.description[locale],
        ...city.sections.map((section) => `## ${section.title[locale]}\n\n${section.body[locale]}`),
        ...city.faq.map((item) => `Q: ${item.q[locale]}\nA: ${item.a[locale]}`),
        `Sources:\n${city.sources.map((source) => `- ${source.name}: ${source.url}`).join("\n")}`,
      ].join("\n\n"),
    }));
  });
  return [...topics, ...cities];
}

function placeDocs(): AgentDoc[] {
  return travelDestinations.flatMap((place) =>
    (["en", "uk", "de"] as const).map((locale) => ({
      id: `place:${locale}:${place.slug}`,
      type: "place" as const,
      title: place.title[locale],
      url: `${BASE_URL}/${locale}/places/${place.slug}`,
      summary: place.summary[locale],
      language: locale,
      country: "CH" as const,
      updated: null,
      text: [
        `Region: ${place.region[locale]}`,
        place.description[locale],
        place.whyVisit[locale],
        `Highlights: ${place.highlights[locale].join(", ")}`,
        `Season: ${place.season[locale]}`,
        `Duration: ${place.duration[locale]}`,
        `Getting there: ${place.arrival[locale]}`,
        `Tip: ${place.tip[locale]}`,
        `Coordinates: ${place.coordinates.latitude}, ${place.coordinates.longitude}`,
        `Source: ${place.sourceUrl}`,
      ].join("\n\n"),
    })),
  );
}

function toolDocs(): AgentDoc[] {
  return TOOLS.map((tool) => ({
    id: `tool:${tool.href.split("/").pop()}`,
    type: "tool" as const,
    title: tool.title,
    url: `${BASE_URL}${tool.href}`,
    summary: tool.text,
    language: "uk" as const,
    country: tool.countries.length === 1 ? tool.countries[0] : null,
    updated: null,
    text: `${tool.text}\n\nCountries: ${tool.countries.join(", ")}. Interactive tool, runs in the browser.`,
  }));
}

function serviceDocs(): AgentDoc[] {
  return ukrainianServices.map((service) => ({
    id: `service:${service.slug}`,
    type: "service" as const,
    title: `${service.name} — ${service.category}, ${service.city}`,
    url: `${BASE_URL}${servicePath(service)}`,
    summary: service.summary,
    language: "uk" as const,
    country: service.country,
    updated: service.checkedAt,
    text: [
      service.summary,
      `Ukrainian connection: ${service.ukrainianConnection}`,
      `Address: ${[service.street, service.postalCode, service.city].filter(Boolean).join(", ")} (${service.region})`,
      service.phoneDisplay ? `Phone: ${service.phoneDisplay}` : "",
      `Website: ${service.website}`,
      `Hours: ${service.hoursNote}`,
      `Services:\n${service.services.map((s) => `- ${s.title}: ${s.description}`).join("\n")}`,
      `Sources: ${service.sources.map((s) => s.url).join(", ")}`,
    ].filter(Boolean).join("\n\n"),
  }));
}

async function eventDocs(): Promise<AgentDoc[]> {
  const now = Date.now();
  const events = (await getAllEvents()).filter((event) => new Date(event.ends_at ?? event.starts_at).getTime() >= now);
  return events.map((event) => {
    const country = (COUNTRIES as readonly string[]).includes(event.country_code) ? (event.country_code as Country) : null;
    return {
      id: `event:${event.id}`,
      type: "event" as const,
      title: event.title,
      url: `${BASE_URL}/uk/events`,
      summary: `${event.starts_at.slice(0, 10)}, ${event.city}. ${excerpt(event.description, 180)}`,
      language: "uk" as const,
      country,
      updated: null,
      text: [
        event.description,
        `Category: ${eventCategoryLabel(event.category)}`,
        `Starts: ${event.starts_at}${event.ends_at ? `, ends: ${event.ends_at}` : ""}`,
        `Place: ${[event.venue_name, event.address, event.city].filter(Boolean).join(", ")}`,
        `Price: ${event.is_free ? "free" : event.price_info ?? "see organiser"}`,
        `Organiser: ${event.organizer_name}${event.is_verified ? " (verified)" : ""}`,
      ].join("\n\n"),
    };
  });
}

/* ---------- Index ---------- */

let cached: { at: number; docs: Promise<IndexedDoc[]> } | null = null;

async function buildIndex(): Promise<IndexedDoc[]> {
  const settled = await Promise.allSettled([
    articleDocs(),
    guideDocs(),
    Promise.resolve(cantonDocs()),
    Promise.resolve(dachDocs()),
    Promise.resolve(placeDocs()),
    Promise.resolve(toolDocs()),
    Promise.resolve(serviceDocs()),
    eventDocs(),
  ]);
  return settled.flatMap((result) => (result.status === "fulfilled" ? result.value : [])).map(indexDoc);
}

export function getIndex(): Promise<IndexedDoc[]> {
  if (!cached || Date.now() - cached.at > INDEX_TTL_MS) {
    const docs = buildIndex();
    cached = { at: Date.now(), docs };
    docs.catch(() => { cached = null; });
  }
  return cached.docs;
}

function matches(tokens: string[], term: string, prefix: string) {
  return tokens.some((token) => token === term || (prefix.length >= 4 && token.startsWith(prefix)));
}

function score(doc: IndexedDoc, terms: string[]) {
  let total = 0;
  let hit = 0;
  for (const term of terms) {
    const prefix = stem(term);
    let termScore = 0;
    if (matches(doc.titleTokens, term, prefix)) termScore += 6;
    if (matches(doc.summaryTokens, term, prefix)) termScore += 3;
    if (doc.bodyTokens.has(term)) termScore += 2;
    else if (matches(doc.bodyList, term, prefix)) termScore += 1;
    if (termScore) hit += 1;
    total += termScore;
  }
  if (!hit) return 0;
  // Reward documents that cover every term of the query.
  return total * (hit / terms.length) * (hit === terms.length ? 1.5 : 1);
}

export function clampLimit(value: unknown) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 1) return 10;
  return Math.min(Math.floor(n), MAX_LIMIT);
}

export function toResult(doc: IndexedDoc, value: number): SearchResult {
  const { text: _text, titleTokens: _t, summaryTokens: _s, bodyTokens: _b, bodyList: _l, ...rest } = doc;
  return { ...rest, score: Math.round(value * 10) / 10 };
}

export async function searchSite({ query, type, country, language, limit }: SearchParams) {
  const docs = await getIndex();
  const terms = Array.from(new Set(tokenize(query))).filter((term) => !STOP_WORDS.has(term)).slice(0, 12);
  const filtered = docs.filter((doc) =>
    (!type || doc.type === type) && (!country || doc.country === country || doc.country === null) && (!language || doc.language === language),
  );
  const ranked = terms.length
    ? filtered.map((doc) => ({ doc, value: score(doc, terms) })).filter((item) => item.value > 0).sort((a, b) => b.value - a.value)
    : [];
  return {
    query,
    total: ranked.length,
    results: ranked.slice(0, clampLimit(limit)).map(({ doc, value }) => toResult(doc, value)),
  };
}

export async function fetchDoc(id: string): Promise<AgentDoc | null> {
  const docs = await getIndex();
  const doc = docs.find((item) => item.id === id);
  if (!doc) return null;
  const { titleTokens: _t, summaryTokens: _s, bodyTokens: _b, bodyList: _l, ...rest } = doc;
  return rest;
}

export function parseEnum<T extends string>(value: unknown, allowed: readonly T[]): T | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  const found = allowed.find((item) => item.toLowerCase() === v.toLowerCase());
  return found ?? null;
}

export const AGENT_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type, accept, mcp-session-id, mcp-protocol-version",
  "x-robots-tag": "noindex",
};
