/**
 * Event listings (афіша) for the light site.
 * Data comes from the Sweezy API; only approved, public, upcoming events are returned there.
 * Pure helpers here are safe to import from client components.
 */
import { API_BASE, type CountryCode } from "./config";

export type EventCategory =
  | "community"
  | "kids"
  | "education"
  | "career"
  | "legal"
  | "health"
  | "language"
  | "culture"
  | "sports"
  | "other";

export type SiteEvent = {
  id: string;
  title: string;
  description: string;
  category: EventCategory | string;
  canton: string;
  country_code: CountryCode | string;
  subdivision_code: string;
  currency_code: string;
  city: string;
  venue_name: string | null;
  address: string | null;
  starts_at: string;
  ends_at: string | null;
  is_free: boolean;
  price_info: string | null;
  contact_type: string;
  organizer_name: string;
  is_verified: boolean;
  /** Official page of a curated event (markets, festivals); absent for community posts. */
  website_url?: string | null;
  /** Freely licensed cover photo (hosted under /event-photos) and its author/license line. */
  image_url?: string | null;
  image_credit?: string | null;
};

export const EVENT_CATEGORIES: { value: EventCategory; label: string }[] = [
  { value: "community", label: "Громада" },
  { value: "culture", label: "Культура" },
  { value: "kids", label: "Для дітей" },
  { value: "education", label: "Освіта" },
  { value: "language", label: "Мова" },
  { value: "career", label: "Кар'єра" },
  { value: "legal", label: "Право й документи" },
  { value: "health", label: "Здоров'я" },
  { value: "sports", label: "Спорт" },
  { value: "other", label: "Інше" },
];

export function categoryLabel(value: string) {
  return EVENT_CATEGORIES.find((category) => category.value === value)?.label ?? "Інше";
}

/** Subdivision codes accepted by the Sweezy API (backend app/core/countries.py). */
export const REGIONS: Record<CountryCode, { code: string; name: string }[]> = {
  CH: [
    { code: "AG", name: "Аргау (Aargau)" },
    { code: "AI", name: "Аппенцелль-Іннерроден" },
    { code: "AR", name: "Аппенцелль-Ауссерроден" },
    { code: "BE", name: "Берн (Bern)" },
    { code: "BL", name: "Базель-Ланд" },
    { code: "BS", name: "Базель-Штадт" },
    { code: "FR", name: "Фрібур (Fribourg)" },
    { code: "GE", name: "Женева (Genève)" },
    { code: "GL", name: "Гларус (Glarus)" },
    { code: "GR", name: "Граубюнден" },
    { code: "JU", name: "Юра (Jura)" },
    { code: "LU", name: "Люцерн (Luzern)" },
    { code: "NE", name: "Невшатель (Neuchâtel)" },
    { code: "NW", name: "Нідвальден" },
    { code: "OW", name: "Обвальден" },
    { code: "SG", name: "Санкт-Галлен" },
    { code: "SH", name: "Шаффгаузен" },
    { code: "SO", name: "Золотурн (Solothurn)" },
    { code: "SZ", name: "Швіц (Schwyz)" },
    { code: "TG", name: "Тургау (Thurgau)" },
    { code: "TI", name: "Тічино (Ticino)" },
    { code: "UR", name: "Урі (Uri)" },
    { code: "VD", name: "Во (Vaud)" },
    { code: "VS", name: "Вале (Valais)" },
    { code: "ZG", name: "Цуг (Zug)" },
    { code: "ZH", name: "Цюрих (Zürich)" },
  ],
  DE: [
    { code: "DE-BW", name: "Баден-Вюртемберг" },
    { code: "DE-BY", name: "Баварія" },
    { code: "DE-BE", name: "Берлін" },
    { code: "DE-BB", name: "Бранденбург" },
    { code: "DE-HB", name: "Бремен" },
    { code: "DE-HH", name: "Гамбург" },
    { code: "DE-HE", name: "Гессен" },
    { code: "DE-MV", name: "Мекленбург-Передня Померанія" },
    { code: "DE-NI", name: "Нижня Саксонія" },
    { code: "DE-NW", name: "Північний Рейн-Вестфалія" },
    { code: "DE-RP", name: "Рейнланд-Пфальц" },
    { code: "DE-SL", name: "Саар" },
    { code: "DE-SN", name: "Саксонія" },
    { code: "DE-ST", name: "Саксонія-Ангальт" },
    { code: "DE-SH", name: "Шлезвіг-Гольштейн" },
    { code: "DE-TH", name: "Тюрингія" },
  ],
  AT: [
    { code: "AT-1", name: "Бургенланд" },
    { code: "AT-2", name: "Каринтія (Kärnten)" },
    { code: "AT-3", name: "Нижня Австрія" },
    { code: "AT-4", name: "Верхня Австрія" },
    { code: "AT-5", name: "Зальцбург" },
    { code: "AT-6", name: "Штирія (Steiermark)" },
    { code: "AT-7", name: "Тіроль" },
    { code: "AT-8", name: "Форарльберг" },
    { code: "AT-9", name: "Відень (Wien)" },
  ],
};

export function regionName(country: string, code: string) {
  return REGIONS[country as CountryCode]?.find((region) => region.code === code)?.name ?? code;
}

/** City centres used for the radius filter. Coordinates are approximate city centres. */
export type EventCity = { name: string; uk: string; country: CountryCode; lat: number; lon: number; aliases?: string[] };

export const EVENT_CITIES: EventCity[] = [
  { name: "Zürich", uk: "Цюрих", country: "CH", lat: 47.3769, lon: 8.5417, aliases: ["Zurich", "Zuerich"] },
  { name: "Genève", uk: "Женева", country: "CH", lat: 46.2044, lon: 6.1432, aliases: ["Geneva", "Genf", "Geneve"] },
  { name: "Basel", uk: "Базель", country: "CH", lat: 47.5596, lon: 7.5886, aliases: ["Bâle"] },
  { name: "Bern", uk: "Берн", country: "CH", lat: 46.948, lon: 7.4474, aliases: ["Berne"] },
  { name: "Lausanne", uk: "Лозанна", country: "CH", lat: 46.5197, lon: 6.6323 },
  { name: "Winterthur", uk: "Вінтертур", country: "CH", lat: 47.4988, lon: 8.7237 },
  { name: "Luzern", uk: "Люцерн", country: "CH", lat: 47.0502, lon: 8.3093, aliases: ["Lucerne"] },
  { name: "St. Gallen", uk: "Санкт-Галлен", country: "CH", lat: 47.4245, lon: 9.3767, aliases: ["Sankt Gallen", "St Gallen"] },
  { name: "Lugano", uk: "Лугано", country: "CH", lat: 46.0037, lon: 8.9511 },
  { name: "Biel/Bienne", uk: "Біль", country: "CH", lat: 47.1368, lon: 7.2468, aliases: ["Biel", "Bienne"] },
  { name: "Thun", uk: "Тун", country: "CH", lat: 46.758, lon: 7.628 },
  { name: "Fribourg", uk: "Фрібур", country: "CH", lat: 46.8065, lon: 7.1619, aliases: ["Freiburg im Üechtland"] },
  { name: "Schaffhausen", uk: "Шаффгаузен", country: "CH", lat: 47.6973, lon: 8.6349 },
  { name: "Chur", uk: "Кур", country: "CH", lat: 46.8508, lon: 9.532 },
  { name: "Neuchâtel", uk: "Невшатель", country: "CH", lat: 46.99, lon: 6.9293, aliases: ["Neuchatel"] },
  { name: "Zug", uk: "Цуг", country: "CH", lat: 47.1662, lon: 8.5155 },
  { name: "Aarau", uk: "Аарау", country: "CH", lat: 47.3925, lon: 8.0444 },
  { name: "Baden", uk: "Баден", country: "CH", lat: 47.4733, lon: 8.3059 },
  { name: "Sion", uk: "Сьон", country: "CH", lat: 46.2331, lon: 7.3606, aliases: ["Sitten"] },
  { name: "Solothurn", uk: "Золотурн", country: "CH", lat: 47.2088, lon: 7.5323 },
  { name: "Frauenfeld", uk: "Фрауенфельд", country: "CH", lat: 47.5536, lon: 8.8987 },
  { name: "Berlin", uk: "Берлін", country: "DE", lat: 52.52, lon: 13.405 },
  { name: "Hamburg", uk: "Гамбург", country: "DE", lat: 53.5511, lon: 9.9937 },
  { name: "München", uk: "Мюнхен", country: "DE", lat: 48.1351, lon: 11.582, aliases: ["Munich", "Muenchen"] },
  { name: "Köln", uk: "Кельн", country: "DE", lat: 50.9375, lon: 6.9603, aliases: ["Cologne", "Koeln"] },
  { name: "Frankfurt am Main", uk: "Франкфурт-на-Майні", country: "DE", lat: 50.1109, lon: 8.6821, aliases: ["Frankfurt"] },
  { name: "Stuttgart", uk: "Штутгарт", country: "DE", lat: 48.7758, lon: 9.1829 },
  { name: "Düsseldorf", uk: "Дюссельдорф", country: "DE", lat: 51.2277, lon: 6.7735, aliases: ["Duesseldorf"] },
  { name: "Leipzig", uk: "Лейпциг", country: "DE", lat: 51.3397, lon: 12.3731 },
  { name: "Dortmund", uk: "Дортмунд", country: "DE", lat: 51.5136, lon: 7.4653 },
  { name: "Essen", uk: "Ессен", country: "DE", lat: 51.4556, lon: 7.0116 },
  { name: "Bremen", uk: "Бремен", country: "DE", lat: 53.0793, lon: 8.8017 },
  { name: "Dresden", uk: "Дрезден", country: "DE", lat: 51.0504, lon: 13.7373 },
  { name: "Hannover", uk: "Ганновер", country: "DE", lat: 52.3759, lon: 9.732, aliases: ["Hanover"] },
  { name: "Nürnberg", uk: "Нюрнберг", country: "DE", lat: 49.4521, lon: 11.0767, aliases: ["Nuremberg", "Nuernberg"] },
  { name: "Duisburg", uk: "Дуйсбург", country: "DE", lat: 51.4344, lon: 6.7623 },
  { name: "Bonn", uk: "Бонн", country: "DE", lat: 50.7374, lon: 7.0982 },
  { name: "Münster", uk: "Мюнстер", country: "DE", lat: 51.9607, lon: 7.6261, aliases: ["Muenster"] },
  { name: "Mannheim", uk: "Мангейм", country: "DE", lat: 49.4875, lon: 8.466 },
  { name: "Karlsruhe", uk: "Карлсруе", country: "DE", lat: 49.0069, lon: 8.4037 },
  { name: "Augsburg", uk: "Аугсбург", country: "DE", lat: 48.3705, lon: 10.8978 },
  { name: "Freiburg im Breisgau", uk: "Фрайбург", country: "DE", lat: 47.999, lon: 7.8421, aliases: ["Freiburg"] },
  { name: "Mainz", uk: "Майнц", country: "DE", lat: 49.9929, lon: 8.2473 },
  { name: "Wiesbaden", uk: "Вісбаден", country: "DE", lat: 50.0782, lon: 8.2398 },
  { name: "Kiel", uk: "Кіль", country: "DE", lat: 54.3233, lon: 10.1228 },
  { name: "Rostock", uk: "Росток", country: "DE", lat: 54.0924, lon: 12.0991 },
  { name: "Magdeburg", uk: "Магдебург", country: "DE", lat: 52.1205, lon: 11.6276 },
  { name: "Erfurt", uk: "Ерфурт", country: "DE", lat: 50.9848, lon: 11.0299 },
  { name: "Potsdam", uk: "Потсдам", country: "DE", lat: 52.3906, lon: 13.0645 },
  { name: "Saarbrücken", uk: "Саарбрюккен", country: "DE", lat: 49.2402, lon: 6.9969, aliases: ["Saarbruecken"] },
  { name: "Regensburg", uk: "Регенсбург", country: "DE", lat: 49.0134, lon: 12.1016 },
  { name: "Heidelberg", uk: "Гайдельберг", country: "DE", lat: 49.3988, lon: 8.6724 },
  { name: "Wien", uk: "Відень", country: "AT", lat: 48.2082, lon: 16.3738, aliases: ["Vienna"] },
  { name: "Graz", uk: "Грац", country: "AT", lat: 47.0707, lon: 15.4395 },
  { name: "Linz", uk: "Лінц", country: "AT", lat: 48.3069, lon: 14.2858 },
  { name: "Salzburg", uk: "Зальцбург", country: "AT", lat: 47.8095, lon: 13.055 },
  { name: "Innsbruck", uk: "Інсбрук", country: "AT", lat: 47.2692, lon: 11.4041 },
  { name: "Klagenfurt", uk: "Клагенфурт", country: "AT", lat: 46.6249, lon: 14.305, aliases: ["Klagenfurt am Wörthersee"] },
  { name: "Villach", uk: "Філлах", country: "AT", lat: 46.6111, lon: 13.8558 },
  { name: "Wels", uk: "Вельс", country: "AT", lat: 48.1575, lon: 14.0289 },
  { name: "St. Pölten", uk: "Санкт-Пельтен", country: "AT", lat: 48.2047, lon: 15.6256, aliases: ["Sankt Pölten", "St Poelten"] },
  { name: "Dornbirn", uk: "Дорнбірн", country: "AT", lat: 47.4125, lon: 9.7417 },
  { name: "Bregenz", uk: "Брегенц", country: "AT", lat: 47.5031, lon: 9.7471 },
  { name: "Eisenstadt", uk: "Айзенштадт", country: "AT", lat: 47.8456, lon: 16.5233 },
];

export function normalizeCityName(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[^a-zа-яіїєґ0-9]+/gi, "");
}

const CITY_INDEX = new Map<string, EventCity>();
for (const city of EVENT_CITIES) {
  for (const key of [city.name, city.uk, ...(city.aliases ?? [])]) CITY_INDEX.set(normalizeCityName(key), city);
}

export function findCity(value: string | null | undefined): EventCity | undefined {
  if (!value) return undefined;
  return CITY_INDEX.get(normalizeCityName(value));
}

export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

export type DateRange = "all" | "today" | "weekend" | "week" | "month";

export const DATE_RANGES: { value: DateRange; label: string }[] = [
  { value: "all", label: "Усі дати" },
  { value: "today", label: "Сьогодні" },
  { value: "weekend", label: "Ці вихідні" },
  { value: "week", label: "Цей тиждень" },
  { value: "month", label: "Цей місяць" },
];

function startOfDay(date: Date) {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function addDays(date: Date, days: number) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

/** [from, to) window in the visitor's local time. */
export function dateWindow(range: DateRange, now = new Date()): [Date, Date] | null {
  const today = startOfDay(now);
  const weekday = today.getDay(); // 0 = Sunday
  switch (range) {
    case "today":
      return [today, addDays(today, 1)];
    case "weekend": {
      if (weekday === 6) return [today, addDays(today, 2)];
      if (weekday === 0) return [today, addDays(today, 1)];
      const saturday = addDays(today, 6 - weekday);
      return [saturday, addDays(saturday, 2)];
    }
    case "week": {
      const daysToMonday = weekday === 0 ? 1 : 8 - weekday;
      return [today, addDays(today, daysToMonday)];
    }
    case "month":
      return [today, new Date(today.getFullYear(), today.getMonth() + 1, 1)];
    default:
      return null;
  }
}

/** Event overlaps the window when it starts before the window ends and ends (or starts) after it begins. */
export function eventInWindow(event: Pick<SiteEvent, "starts_at" | "ends_at">, window: [Date, Date] | null) {
  if (!window) return true;
  const start = new Date(event.starts_at).getTime();
  const end = event.ends_at ? new Date(event.ends_at).getTime() : start;
  return start < window[1].getTime() && end >= window[0].getTime();
}

const EVENT_TZ = "Europe/Zurich";

export function eventDateParts(value: string) {
  const date = new Date(value);
  const part = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("uk-UA", { timeZone: EVENT_TZ, ...options }).format(date);
  return {
    day: part({ day: "numeric" }),
    month: part({ month: "short" }).replace(".", ""),
    weekday: part({ weekday: "short" }),
    time: part({ hour: "2-digit", minute: "2-digit", hour12: false }),
    full: part({ day: "numeric", month: "long", year: "numeric" }),
  };
}

/** Markets and festivals span days or weeks; a one-evening meetup does not. */
export function isMultiDay(event: Pick<SiteEvent, "starts_at" | "ends_at">) {
  if (!event.ends_at) return false;
  const day = (value: string) => new Intl.DateTimeFormat("en-CA", { timeZone: EVENT_TZ }).format(new Date(value));
  return day(event.starts_at) !== day(event.ends_at);
}

/** Already open and not over yet. */
export function isRunning(event: Pick<SiteEvent, "starts_at" | "ends_at">, now = Date.now()) {
  if (!event.ends_at) return false;
  return new Date(event.starts_at).getTime() <= now && new Date(event.ends_at).getTime() >= now;
}

/** Running events sort as "now", so a market that opened in November is not listed as past. */
export function eventSortTime(event: Pick<SiteEvent, "starts_at" | "ends_at">, now = Date.now()) {
  return isRunning(event, now) ? now : new Date(event.starts_at).getTime();
}

/** "19 лист. – 23 груд." for multi-day events. */
export function eventRangeLabel(event: Pick<SiteEvent, "starts_at" | "ends_at">) {
  if (!event.ends_at) return eventDateParts(event.starts_at).full;
  const format = (value: string) =>
    new Intl.DateTimeFormat("uk-UA", { timeZone: EVENT_TZ, day: "numeric", month: "short" }).format(new Date(value));
  return `${format(event.starts_at)} – ${format(event.ends_at)}`;
}

/** Our own cover photos only: an absolute sweezy.world URL becomes a local /event-photos path. */
export function eventPhoto(event: Pick<SiteEvent, "image_url">) {
  const url = event.image_url?.trim();
  if (!url) return null;
  const match = url.match(/^https:\/\/(?:www\.)?sweezy\.world(\/event-photos\/[a-z0-9-]+\.webp)$/);
  return match ? match[1] : null;
}

/** Only https links from the API are shown. */
export function safeWebsite(event: Pick<SiteEvent, "website_url">) {
  const url = event.website_url?.trim();
  return url && url.startsWith("https://") ? url : null;
}

/**
 * Paid placements are booked by request and invoice (see /events/promote).
 * After payment, add the event id here; entries expire automatically after `until`.
 */
export type Promotion = { eventId: string; kind: "featured" | "city-pin"; until: string };
export const PROMOTIONS: Promotion[] = [];

export function activePromotions(now = new Date()) {
  return PROMOTIONS.filter((promotion) => new Date(promotion.until).getTime() >= now.getTime());
}

const COUNTRY_CODES: CountryCode[] = ["CH", "DE", "AT"];

async function fetchCountryEvents(code: CountryCode): Promise<SiteEvent[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(`${API_BASE}/events/?country_code=${code}&per_page=100`, {
      signal: controller.signal,
      headers: { accept: "application/json" },
      next: { revalidate: 600 },
    });
    if (!response.ok) return [];
    const data = (await response.json()) as { items?: SiteEvent[] };
    return Array.isArray(data.items) ? data.items.filter((item) => item && item.id && item.starts_at) : [];
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

/** All upcoming public events in CH, DE and AT, soonest first. Never throws. */
export async function getAllEvents(): Promise<SiteEvent[]> {
  const lists = await Promise.all(COUNTRY_CODES.map(fetchCountryEvents));
  const now = Date.now();
  return lists
    .flat()
    .filter((event) => new Date(event.ends_at ?? event.starts_at).getTime() >= now)
    // Among markets that are open now, the one closing soonest comes first.
    .sort((a, b) => eventSortTime(a, now) - eventSortTime(b, now) || new Date(a.ends_at ?? a.starts_at).getTime() - new Date(b.ends_at ?? b.starts_at).getTime());
}

/** For the home page and country hubs. */
export async function getUpcomingEvents({ limit = 4, country }: { limit?: number; country?: CountryCode } = {}): Promise<SiteEvent[]> {
  const events = await getAllEvents();
  const now = Date.now();
  return events
    .filter((event) => (!country || event.country_code === country) && new Date(event.ends_at ?? event.starts_at).getTime() >= now)
    .slice(0, limit);
}
