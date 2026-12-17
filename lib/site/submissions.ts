/** Validation for public form submissions (event proposals and paid promotion requests). */
import { EVENT_CATEGORIES, REGIONS } from "./events";
import type { CountryCode } from "./config";

export type SubmissionType = "event" | "promotion";

export type EventSubmission = {
  title: string;
  description: string;
  category: string;
  country_code: CountryCode;
  subdivision_code: string;
  city: string;
  venue_name: string;
  address: string;
  starts_at: string;
  ends_at: string;
  is_free: boolean;
  price_info: string;
  organizer_name: string;
  email: string;
  telegram: string;
  phone: string;
};

export type PromotionSubmission = {
  name: string;
  email: string;
  event: string;
  option: "featured" | "city-pin";
  country_code: CountryCode;
  city: string;
  start_week: string;
  weeks: number;
  comment: string;
};

export type ValidationResult<T> = { ok: true; value: T } | { ok: false; fields: string[] };

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const LOCAL_DATETIME_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const COUNTRY_CODES = ["CH", "DE", "AT"] as const;

type Raw = Record<string, unknown>;

function text(raw: Raw, key: string, max: number) {
  const value = raw[key];
  if (typeof value !== "string") return "";
  // Collapse control characters except newlines/tabs, then trim and cap.
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

function country(raw: Raw): CountryCode | null {
  const value = text(raw, "country_code", 2).toUpperCase();
  return (COUNTRY_CODES as readonly string[]).includes(value) ? (value as CountryCode) : null;
}

export function isEmail(value: string) {
  return value.length <= 254 && EMAIL_RE.test(value);
}

/** True when the honeypot field was filled in (bots). */
export function isBot(raw: Raw) {
  return typeof raw.website === "string" && raw.website.trim() !== "";
}

export function validateEvent(raw: Raw): ValidationResult<EventSubmission> {
  const fields: string[] = [];
  const countryCode = country(raw);
  const value: EventSubmission = {
    title: text(raw, "title", 120),
    description: text(raw, "description", 2000),
    category: text(raw, "category", 20),
    country_code: countryCode ?? "CH",
    subdivision_code: text(raw, "subdivision_code", 10).toUpperCase(),
    city: text(raw, "city", 120),
    venue_name: text(raw, "venue_name", 150),
    address: text(raw, "address", 255),
    starts_at: text(raw, "starts_at", 16),
    ends_at: text(raw, "ends_at", 16),
    is_free: raw.is_free === true,
    price_info: text(raw, "price_info", 100),
    organizer_name: text(raw, "organizer_name", 100),
    email: text(raw, "email", 254),
    telegram: text(raw, "telegram", 64),
    phone: text(raw, "phone", 40),
  };

  if (value.title.length < 3) fields.push("title");
  if (value.description.length < 10) fields.push("description");
  if (!EVENT_CATEGORIES.some((category) => category.value === value.category)) fields.push("category");
  if (!countryCode) fields.push("country_code");
  else if (!REGIONS[countryCode].some((region) => region.code === value.subdivision_code)) fields.push("subdivision_code");
  if (!value.city) fields.push("city");
  if (!value.organizer_name) fields.push("organizer_name");
  if (!isEmail(value.email)) fields.push("email");
  if (!value.is_free && !value.price_info) fields.push("price_info");

  const start = LOCAL_DATETIME_RE.test(value.starts_at) ? new Date(`${value.starts_at}:00`) : null;
  if (!start || Number.isNaN(start.getTime())) fields.push("starts_at");
  else if (start.getTime() < Date.now() - 24 * 60 * 60 * 1000) fields.push("starts_at");
  if (value.ends_at) {
    const end = LOCAL_DATETIME_RE.test(value.ends_at) ? new Date(`${value.ends_at}:00`) : null;
    if (!end || Number.isNaN(end.getTime()) || (start && end.getTime() < start.getTime())) fields.push("ends_at");
  }
  if (raw.consent !== true) fields.push("consent");
  if (raw.confirm !== true) fields.push("confirm");

  return fields.length ? { ok: false, fields } : { ok: true, value };
}

export function validatePromotion(raw: Raw): ValidationResult<PromotionSubmission> {
  const fields: string[] = [];
  const countryCode = country(raw);
  const option = text(raw, "option", 10);
  const weeks = typeof raw.weeks === "number" ? raw.weeks : Number(raw.weeks);
  const value: PromotionSubmission = {
    name: text(raw, "name", 100),
    email: text(raw, "email", 254),
    event: text(raw, "event", 300),
    option: option === "city-pin" ? "city-pin" : "featured",
    country_code: countryCode ?? "CH",
    city: text(raw, "city", 120),
    start_week: text(raw, "start_week", 10),
    weeks: Number.isInteger(weeks) ? weeks : 0,
    comment: text(raw, "comment", 1000),
  };

  if (!value.name) fields.push("name");
  if (!isEmail(value.email)) fields.push("email");
  if (value.event.length < 3) fields.push("event");
  if (option !== "featured" && option !== "city-pin") fields.push("option");
  if (!countryCode) fields.push("country_code");
  if (value.option === "city-pin" && !value.city) fields.push("city");
  if (!DATE_RE.test(value.start_week) || Number.isNaN(new Date(value.start_week).getTime())) fields.push("start_week");
  if (value.weeks < 1 || value.weeks > 12) fields.push("weeks");
  if (raw.consent !== true) fields.push("consent");

  return fields.length ? { ok: false, fields } : { ok: true, value };
}
