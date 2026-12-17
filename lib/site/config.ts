/** Shared settings for the Ukrainian light site in app/(site). */

export const SITE_URL = "https://www.sweezy.world";
export const SITE_NAME = "Sweezy";
export const APP_STORE_ID = "6759244315";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
/** Host the iOS app generates share links for (DeepLinkService.generateURL). */
export const APP_LINK_HOST = "https://sweezy.app";
export const SUPPORT_EMAIL = "support@sweezy.world";
export const API_BASE = "https://sweezy-api.onrender.com/api/v1";

export type CountryCode = "CH" | "DE" | "AT";

export type Country = {
  code: CountryCode;
  slug: "ch" | "de" | "at";
  name: string;
  /** Locative: «у Швейцарії». */
  inName: string;
  /** Genitive for headings: «Швейцарії». */
  genitive: string;
  currency: "CHF" | "EUR";
  regionWord: string;
  regionsWord: string;
  regionCount: number;
};

export const COUNTRIES: Country[] = [
  { code: "CH", slug: "ch", name: "Швейцарія", inName: "у Швейцарії", genitive: "Швейцарії", currency: "CHF", regionWord: "кантон", regionsWord: "кантонів", regionCount: 26 },
  { code: "DE", slug: "de", name: "Німеччина", inName: "у Німеччині", genitive: "Німеччини", currency: "EUR", regionWord: "земля", regionsWord: "земель", regionCount: 16 },
  { code: "AT", slug: "at", name: "Австрія", inName: "в Австрії", genitive: "Австрії", currency: "EUR", regionWord: "земля", regionsWord: "земель", regionCount: 9 },
];

export function getCountry(code: string): Country | undefined {
  const upper = code.toUpperCase();
  return COUNTRIES.find((country) => country.code === upper);
}

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function formatDateUk(value: string | Date | null | undefined) {
  if (!value) return null;
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("uk-UA", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Zurich" }).format(date);
}

export function formatDateShort(value: string | Date | null | undefined) {
  if (!value) return null;
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("uk-UA", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Zurich" }).format(date);
}

/** Ukrainian plural: plural(5, ["гайд", "гайди", "гайдів"]). */
export function plural(n: number, forms: [string, string, string]) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}
