/**
 * Public holidays for Switzerland (26 cantons), Germany (16 Länder) and Austria (9 Länder).
 *
 * Sources (checked 17.12.2026): CH — BJ "Gesetzliche Feiertage … der Kantone" (bj.admin.ch, Zivilprozessrecht)
 * and the cantonal matrix in de.wikipedia "Feiertage in der Schweiz"; DE — BMI "Nationale Feiertage" and the
 * Länder Feiertagsgesetze as tabulated in de.wikipedia "Feiertag (Deutschland)"; AT — § 7 Arbeitsruhegesetz (RIS)
 * and Landesfeiertage (Landespatrone) per de.wikipedia "Feiertage in Österreich".
 */

import type { CountryCode } from "./config";

export type HolidayScope = "national" | "regional" | "partial" | "half" | "customary" | "observance";

type RegionRule = HolidayScope | { scope: HolidayScope; note?: string; when?: (date: Date) => boolean };

type Rule = {
  id: string;
  de: string;
  uk: string;
  date: (year: number, easter: Date) => Date;
  regions: "all" | Record<string, RegionRule>;
  note?: string;
};

export type Region = { code: string; slug: string; de: string; uk: string };

export type Holiday = {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  de: string;
  uk: string;
  scope: HolidayScope;
  note?: string;
};

export const HOLIDAYS_CHECKED_AT = "2026-12-17";

// ---------------------------------------------------------------- date helpers

const utc = (year: number, month: number, day: number) => new Date(Date.UTC(year, month - 1, day));
const addDays = (date: Date, days: number) => new Date(date.getTime() + days * 86_400_000);

/** Gregorian Easter Sunday (Meeus/Jones/Butcher). */
export function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return utc(year, month, day);
}

/** First given weekday (0 = Sunday) on or after a date. */
function firstWeekdayOnOrAfter(date: Date, weekday: number) {
  return addDays(date, (weekday - date.getUTCDay() + 7) % 7);
}

export function toIso(date: Date) {
  return date.toISOString().slice(0, 10);
}

/** Today's calendar date in Central European time, as YYYY-MM-DD. */
export function todayIso(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  return parts;
}

export function currentYear(now = new Date()) {
  return Number(todayIso(now).slice(0, 4));
}

const fixed = (month: number, day: number) => (year: number) => utc(year, month, day);
const easterOffset = (days: number) => (_year: number, easter: Date) => addDays(easter, days);

// Näfelser Fahrt: first Thursday of April; moved one week later when it falls on Maundy Thursday.
const naefelserFahrt = (year: number, easter: Date) => {
  const first = firstWeekdayOnOrAfter(utc(year, 4, 1), 4);
  return toIso(first) === toIso(addDays(easter, -3)) ? addDays(first, 7) : first;
};
// Jeûne genevois: Thursday after the first Sunday of September.
const jeuneGenevois = (year: number) => addDays(firstWeekdayOnOrAfter(utc(year, 9, 1), 0), 4);
// Lundi du Jeûne: Monday after the federal fast day (third Sunday of September).
const bettagsmontag = (year: number) => addDays(firstWeekdayOnOrAfter(utc(year, 9, 1), 0), 15);
// Buß- und Bettag: the Wednesday before 23 November.
const bussUndBettag = (year: number) => addDays(firstWeekdayOnOrAfter(utc(year, 11, 16), 3), 0);

// ---------------------------------------------------------------- regions

export const REGIONS: Record<CountryCode, Region[]> = {
  CH: [
    ["ZH", "Zürich", "Цюрих"], ["BE", "Bern", "Берн"], ["LU", "Luzern", "Люцерн"], ["UR", "Uri", "Урі"],
    ["SZ", "Schwyz", "Швіц"], ["OW", "Obwalden", "Обвальден"], ["NW", "Nidwalden", "Нідвальден"], ["GL", "Glarus", "Гларус"],
    ["ZG", "Zug", "Цуг"], ["FR", "Freiburg / Fribourg", "Фрібур"], ["SO", "Solothurn", "Золотурн"], ["BS", "Basel-Stadt", "Базель-Штадт"],
    ["BL", "Basel-Landschaft", "Базель-Ланд"], ["SH", "Schaffhausen", "Шаффгаузен"], ["AR", "Appenzell Ausserrhoden", "Аппенцелль-Ауссерроден"],
    ["AI", "Appenzell Innerrhoden", "Аппенцелль-Іннерроден"], ["SG", "St. Gallen", "Санкт-Галлен"], ["GR", "Graubünden", "Граубюнден"],
    ["AG", "Aargau", "Ааргау"], ["TG", "Thurgau", "Тургау"], ["TI", "Ticino", "Тічино"], ["VD", "Vaud", "Во"],
    ["VS", "Wallis / Valais", "Вале"], ["NE", "Neuchâtel", "Невшатель"], ["GE", "Genève", "Женева"], ["JU", "Jura", "Юра"],
  ].map(([code, de, uk]) => ({ code, slug: code.toLowerCase(), de, uk })),
  DE: [
    ["BW", "Baden-Württemberg", "Баден-Вюртемберг"], ["BY", "Bayern", "Баварія"], ["BE", "Berlin", "Берлін"],
    ["BB", "Brandenburg", "Бранденбург"], ["HB", "Bremen", "Бремен"], ["HH", "Hamburg", "Гамбург"], ["HE", "Hessen", "Гессен"],
    ["MV", "Mecklenburg-Vorpommern", "Мекленбург-Передня Померанія"], ["NI", "Niedersachsen", "Нижня Саксонія"],
    ["NW", "Nordrhein-Westfalen", "Північний Рейн-Вестфалія"], ["RP", "Rheinland-Pfalz", "Рейнланд-Пфальц"], ["SL", "Saarland", "Саар"],
    ["SN", "Sachsen", "Саксонія"], ["ST", "Sachsen-Anhalt", "Саксонія-Ангальт"], ["SH", "Schleswig-Holstein", "Шлезвіг-Гольштейн"],
    ["TH", "Thüringen", "Тюрингія"],
  ].map(([code, de, uk]) => ({ code, slug: code.toLowerCase(), de, uk })),
  AT: [
    ["B", "Burgenland", "Бургенланд"], ["K", "Kärnten", "Каринтія"], ["N", "Niederösterreich", "Нижня Австрія"],
    ["O", "Oberösterreich", "Верхня Австрія"], ["S", "Salzburg", "Зальцбург"], ["ST", "Steiermark", "Штирія"],
    ["T", "Tirol", "Тіроль"], ["V", "Vorarlberg", "Форарльберг"], ["W", "Wien", "Відень"],
  ].map(([code, de, uk]) => ({ code, slug: code.toLowerCase(), de, uk })),
};

// ---------------------------------------------------------------- rules

/** Build a region map from a compact "ZH:A BE:a" string (A/B regional, a/d partial, C/c half, D customary). */
function ch(map: string, notes: Record<string, string> = {}): Record<string, RegionRule> {
  const out: Record<string, RegionRule> = {};
  for (const token of map.trim().split(/\s+/)) {
    const [code, mark] = token.split(":");
    const scope: HolidayScope = mark === "A" || mark === "B" ? "regional" : mark === "a" || mark === "d" ? "partial" : mark === "C" || mark === "c" ? "half" : "customary";
    out[code] = notes[code] ? { scope, note: notes[code] } : scope;
  }
  return out;
}

function list(codes: string, scope: HolidayScope = "regional", note?: string): Record<string, RegionRule> {
  return Object.fromEntries(codes.trim().split(/\s+/).map((code) => [code, note ? { scope, note } : scope]));
}

const CH_RULES: Rule[] = [
  { id: "neujahr", de: "Neujahrstag", uk: "Новий рік", date: fixed(1, 1), regions: "all" },
  {
    id: "berchtoldstag", de: "Berchtoldstag", uk: "День святого Берхтольда", date: fixed(1, 2),
    regions: ch("ZH:D BE:A LU:D OW:D GL:D ZG:D FR:D SO:D SH:D GR:d AG:a TG:A VD:A NE:D GE:D JU:B"),
  },
  { id: "dreikoenige", de: "Heilige Drei Könige", uk: "Богоявлення (Три королі)", date: fixed(1, 6), regions: ch("UR:B SZ:B GR:a TI:A") },
  { id: "instauration", de: "Instauration de la République", uk: "День проголошення Республіки Невшатель", date: fixed(3, 1), regions: list("NE") },
  { id: "josefstag", de: "Josefstag", uk: "День святого Йосипа", date: fixed(3, 19), regions: ch("LU:a UR:B SZ:A NW:A ZG:a GR:a TI:B VS:A") },
  { id: "naefelser-fahrt", de: "Näfelser Fahrt", uk: "Нефельська хода (пам'ять битви при Нефельсі)", date: naefelserFahrt, regions: list("GL") },
  {
    id: "karfreitag", de: "Karfreitag", uk: "Страсна п'ятниця", date: easterOffset(-2),
    regions: ch("ZH:A BE:A LU:A UR:A SZ:A OW:A NW:A GL:A ZG:A FR:A SO:A BS:A BL:A SH:A AR:A AI:A SG:A GR:A AG:A TG:A VD:A NE:A GE:A JU:A"),
  },
  {
    id: "ostermontag", de: "Ostermontag", uk: "Великодній понеділок", date: easterOffset(1),
    regions: ch("ZH:A BE:A LU:D UR:B SZ:B OW:D NW:D GL:A ZG:D FR:D SO:d BS:A BL:A SH:A AR:A AI:A SG:A GR:A AG:a TG:A TI:A VD:A NE:D GE:A JU:A"),
  },
  {
    id: "tag-der-arbeit", de: "Tag der Arbeit", uk: "День праці", date: fixed(5, 1),
    regions: {
      ...ch("ZH:A FR:c SO:C BS:A BL:A SH:B TG:B TI:B NE:A JU:A"),
      AG: { scope: "half", note: "офіційно не свято, але більшість підприємств працює лише до обіду" },
    },
  },
  { id: "auffahrt", de: "Auffahrt", uk: "Вознесіння", date: easterOffset(39), regions: "all" },
  {
    id: "pfingstmontag", de: "Pfingstmontag", uk: "Понеділок після Трійці", date: easterOffset(50),
    regions: ch("ZH:A BE:A LU:D UR:B SZ:B OW:D NW:D GL:B ZG:D FR:D SO:a BS:A BL:A SH:A AR:A AI:A SG:A GR:A AG:a TG:A TI:B VD:A NE:D GE:A JU:A"),
  },
  {
    id: "fronleichnam", de: "Fronleichnam", uk: "Свято Тіла і Крові Христових", date: easterOffset(60),
    regions: ch("LU:A UR:A SZ:A OW:A NW:A ZG:A FR:a SO:a BL:a AI:A GR:a AG:a TI:B VS:A NE:a JU:A"),
  },
  { id: "plebiscite", de: "Fête de l'Indépendance jurassienne", uk: "День незалежності кантону Юра", date: fixed(6, 23), regions: list("JU") },
  { id: "peter-paul", de: "Peter und Paul", uk: "День святих Петра і Павла", date: fixed(6, 29), regions: { TI: "regional", LU: "partial", GR: "partial" } },
  { id: "bundesfeier", de: "Bundesfeiertag", uk: "Національне свято Швейцарії", date: fixed(8, 1), regions: "all" },
  {
    id: "mariae-himmelfahrt", de: "Mariä Himmelfahrt", uk: "Успіння Богородиці", date: fixed(8, 15),
    regions: ch("LU:A UR:A SZ:A OW:A NW:A ZG:A FR:a SO:a BL:a AI:B GR:a AG:a TI:A VS:A JU:B"),
  },
  { id: "jeune-genevois", de: "Jeûne genevois", uk: "Женевський піст", date: jeuneGenevois, regions: list("GE") },
  {
    id: "bettagsmontag", de: "Lundi du Jeûne (Bettagsmontag)", uk: "Понеділок після Дня покаяння", date: bettagsmontag,
    regions: {
      VD: "regional",
      NE: { scope: "customary", note: "офіційно не закріплене, але зазвичай вихідний" },
      BE: { scope: "partial", note: "лише в окремих частинах кантону" },
    },
  },
  { id: "mauritius", de: "Mauritiustag", uk: "День святого Маврикія", date: fixed(9, 22), regions: { AI: { scope: "partial", note: "у всьому кантоні, крім округу Oberegg" } } },
  { id: "bruder-klaus", de: "Bruder Klaus", uk: "День святого Миколая з Флюе", date: fixed(9, 25), regions: list("OW") },
  {
    id: "allerheiligen", de: "Allerheiligen", uk: "День усіх святих", date: fixed(11, 1),
    regions: ch("LU:A UR:A SZ:A OW:A NW:A GL:A ZG:A FR:a SO:a AI:B SG:A GR:a AG:a TI:A VS:A JU:B"),
  },
  {
    id: "mariae-empfaengnis", de: "Mariä Empfängnis", uk: "Непорочне зачаття Діви Марії", date: fixed(12, 8),
    regions: ch("LU:B UR:A SZ:B OW:A NW:A ZG:A FR:a SO:a AI:B GR:a AG:a TI:B VS:A"),
  },
  { id: "weihnachten", de: "Weihnachtstag", uk: "Різдво", date: fixed(12, 25), regions: "all" },
  {
    id: "stephanstag", de: "Stephanstag", uk: "День святого Стефана", date: fixed(12, 26),
    regions: {
      ...ch("ZH:A BE:A LU:A UR:B SZ:B OW:D NW:D GL:A ZG:D FR:D SO:a BS:A BL:A SH:A AR:A AI:A SG:A GR:A AG:a TG:A TI:A"),
      NE: { scope: "regional", note: "лише коли припадає на понеділок", when: (date) => date.getUTCDay() === 1 },
    },
  },
  { id: "restauration", de: "Restauration de la République", uk: "День відновлення Женевської республіки", date: fixed(12, 31), regions: list("GE") },
];

const DE_RULES: Rule[] = [
  { id: "neujahr", de: "Neujahr", uk: "Новий рік", date: fixed(1, 1), regions: "all" },
  { id: "dreikoenige", de: "Heilige Drei Könige", uk: "Богоявлення (Три королі)", date: fixed(1, 6), regions: list("BW BY ST") },
  { id: "frauentag", de: "Internationaler Frauentag", uk: "Міжнародний жіночий день", date: fixed(3, 8), regions: list("BE MV") },
  { id: "karfreitag", de: "Karfreitag", uk: "Страсна п'ятниця", date: easterOffset(-2), regions: "all" },
  { id: "ostersonntag", de: "Ostersonntag", uk: "Великдень", date: easterOffset(0), regions: list("BB HE", "regional", "неділя, закріплена як офіційне свято") },
  { id: "ostermontag", de: "Ostermontag", uk: "Великодній понеділок", date: easterOffset(1), regions: "all" },
  { id: "tag-der-arbeit", de: "Tag der Arbeit", uk: "День праці", date: fixed(5, 1), regions: "all" },
  { id: "himmelfahrt", de: "Christi Himmelfahrt", uk: "Вознесіння", date: easterOffset(39), regions: "all" },
  { id: "pfingstsonntag", de: "Pfingstsonntag", uk: "Трійця", date: easterOffset(49), regions: list("BB HE", "regional", "неділя, закріплена як офіційне свято") },
  { id: "pfingstmontag", de: "Pfingstmontag", uk: "Понеділок після Трійці", date: easterOffset(50), regions: "all" },
  {
    id: "fronleichnam", de: "Fronleichnam", uk: "Свято Тіла і Крові Христових", date: easterOffset(60),
    regions: { ...list("BW BY HE NW RP SL"), ...list("SN TH", "partial", "лише в окремих громадах") },
  },
  { id: "friedensfest", de: "Augsburger Hohes Friedensfest", uk: "Свято миру в Аугсбурзі", date: fixed(8, 8), regions: list("BY", "partial", "лише в місті Аугсбург") },
  {
    id: "mariae-himmelfahrt", de: "Mariä Himmelfahrt", uk: "Успіння Богородиці", date: fixed(8, 15),
    regions: { SL: "regional", BY: { scope: "partial", note: "у громадах з переважно католицьким населенням" } },
  },
  { id: "weltkindertag", de: "Weltkindertag", uk: "Всесвітній день дітей", date: fixed(9, 20), regions: list("TH") },
  { id: "einheit", de: "Tag der Deutschen Einheit", uk: "День німецької єдності", date: fixed(10, 3), regions: "all" },
  { id: "reformationstag", de: "Reformationstag", uk: "День Реформації", date: fixed(10, 31), regions: list("BB HB HH MV NI SN ST SH TH") },
  { id: "allerheiligen", de: "Allerheiligen", uk: "День усіх святих", date: fixed(11, 1), regions: list("BW BY NW RP SL") },
  { id: "buss-und-bettag", de: "Buß- und Bettag", uk: "День покаяння і молитви", date: bussUndBettag, regions: list("SN") },
  { id: "weihnachten", de: "1. Weihnachtsfeiertag", uk: "Різдво", date: fixed(12, 25), regions: "all" },
  { id: "zweiter-weihnachtstag", de: "2. Weihnachtsfeiertag", uk: "Другий день Різдва", date: fixed(12, 26), regions: "all" },
];

const PATRON = "День покровителя землі: зазвичай не працюють школи й частина установ, але для більшості працівників це робочий день";

const AT_RULES: Rule[] = [
  { id: "neujahr", de: "Neujahr", uk: "Новий рік", date: fixed(1, 1), regions: "all" },
  { id: "dreikoenige", de: "Heilige Drei Könige", uk: "Богоявлення (Три королі)", date: fixed(1, 6), regions: "all" },
  { id: "josef", de: "Josefstag", uk: "День святого Йосипа", date: fixed(3, 19), regions: list("K ST T V", "observance", PATRON) },
  { id: "ostermontag", de: "Ostermontag", uk: "Великодній понеділок", date: easterOffset(1), regions: "all" },
  { id: "staatsfeiertag", de: "Staatsfeiertag", uk: "Державне свято (День праці)", date: fixed(5, 1), regions: "all" },
  { id: "florian", de: "Florian", uk: "День святого Флоріана", date: fixed(5, 4), regions: list("O", "observance", PATRON) },
  { id: "himmelfahrt", de: "Christi Himmelfahrt", uk: "Вознесіння", date: easterOffset(39), regions: "all" },
  { id: "pfingstmontag", de: "Pfingstmontag", uk: "Понеділок після Трійці", date: easterOffset(50), regions: "all" },
  { id: "fronleichnam", de: "Fronleichnam", uk: "Свято Тіла і Крові Христових", date: easterOffset(60), regions: "all" },
  { id: "mariae-himmelfahrt", de: "Mariä Himmelfahrt", uk: "Успіння Богородиці", date: fixed(8, 15), regions: "all" },
  { id: "rupert", de: "Rupert", uk: "День святого Руперта", date: fixed(9, 24), regions: list("S", "observance", PATRON) },
  { id: "volksabstimmung", de: "Tag der Volksabstimmung", uk: "День референдуму 1920 року", date: fixed(10, 10), regions: list("K", "observance", PATRON) },
  { id: "nationalfeiertag", de: "Nationalfeiertag", uk: "Національне свято Австрії", date: fixed(10, 26), regions: "all" },
  { id: "allerheiligen", de: "Allerheiligen", uk: "День усіх святих", date: fixed(11, 1), regions: "all" },
  { id: "martin", de: "Martin", uk: "День святого Мартина", date: fixed(11, 11), regions: list("B", "observance", PATRON) },
  { id: "leopold", de: "Leopold", uk: "День святого Леопольда", date: fixed(11, 15), regions: list("N W", "observance", PATRON) },
  { id: "mariae-empfaengnis", de: "Mariä Empfängnis", uk: "Непорочне зачаття Діви Марії", date: fixed(12, 8), regions: "all" },
  { id: "christtag", de: "Christtag", uk: "Різдво", date: fixed(12, 25), regions: "all" },
  { id: "stefanitag", de: "Stefanitag", uk: "День святого Стефана", date: fixed(12, 26), regions: "all" },
];

const RULES: Record<CountryCode, Rule[]> = { CH: CH_RULES, DE: DE_RULES, AT: AT_RULES };

// ---------------------------------------------------------------- public API

export function getRegions(country: CountryCode) {
  return REGIONS[country];
}

export function getRegion(country: CountryCode, slug: string) {
  return REGIONS[country].find((region) => region.slug === slug.toLowerCase());
}

export function getHolidays(country: CountryCode, regionCode: string, year: number): Holiday[] {
  const easter = easterSunday(year);
  const out: Holiday[] = [];
  for (const rule of RULES[country]) {
    const date = rule.date(year, easter);
    if (rule.regions === "all") {
      out.push({ id: rule.id, date: toIso(date), de: rule.de, uk: rule.uk, scope: "national", note: rule.note });
      continue;
    }
    const entry = rule.regions[regionCode];
    if (!entry) continue;
    const spec = typeof entry === "string" ? { scope: entry } : entry;
    if ("when" in spec && spec.when && !spec.when(date)) continue;
    out.push({ id: rule.id, date: toIso(date), de: rule.de, uk: rule.uk, scope: spec.scope, note: "note" in spec ? spec.note : rule.note });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

/** Holidays observed everywhere in the country (same list for every region). */
export function getNationalHolidays(country: CountryCode, year: number): Holiday[] {
  const easter = easterSunday(year);
  return RULES[country]
    .filter((rule) => rule.regions === "all")
    .map((rule) => ({ id: rule.id, date: toIso(rule.date(year, easter)), de: rule.de, uk: rule.uk, scope: "national" as const, note: rule.note }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** The next holiday that is a real day off (excludes partial, half-day and observance-only days). */
export function getNextDayOff(country: CountryCode, regionCode: string, fromIso: string) {
  const year = Number(fromIso.slice(0, 4));
  const all = [...getHolidays(country, regionCode, year), ...getHolidays(country, regionCode, year + 1)];
  return all.find((holiday) => holiday.date >= fromIso && (holiday.scope === "national" || holiday.scope === "regional" || holiday.scope === "customary"));
}

export type SeasonHoliday = {
  id: string;
  date: string;
  uk: string;
  de: string;
  /** Regions where this is a real day off (national, regional or customary). */
  daysOff: number;
  totalRegions: number;
  /** Ukrainian names of the regions with the day off. */
  regions: string[];
};

/**
 * Holidays between two dates (inclusive) with how many cantons / Länder actually get the day off.
 * Used by the festive "що зачинено на свята" block; partial, half-day and observance-only days don't count.
 */
export function getHolidaysInWindow(country: CountryCode, fromIso: string, toIsoDate: string): SeasonHoliday[] {
  const regions = REGIONS[country];
  const years = Array.from(new Set([Number(fromIso.slice(0, 4)), Number(toIsoDate.slice(0, 4))]));
  const byKey = new Map<string, SeasonHoliday>();
  for (const year of years) {
    for (const region of regions) {
      for (const holiday of getHolidays(country, region.code, year)) {
        if (holiday.date < fromIso || holiday.date > toIsoDate) continue;
        const key = `${holiday.id}:${holiday.date}`;
        const entry = byKey.get(key) ?? { id: holiday.id, date: holiday.date, uk: holiday.uk, de: holiday.de, daysOff: 0, totalRegions: regions.length, regions: [] };
        if (holiday.scope === "national" || holiday.scope === "regional" || holiday.scope === "customary") {
          entry.daysOff += 1;
          entry.regions.push(region.uk);
        }
        byKey.set(key, entry);
      }
    }
  }
  return Array.from(byKey.values())
    .filter((holiday) => holiday.daysOff > 0)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function daysBetween(fromIso: string, toIsoDate: string) {
  return Math.round((Date.parse(`${toIsoDate}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / 86_400_000);
}

export const SCOPE_LABEL: Record<HolidayScope, (country: CountryCode) => string> = {
  national: () => "по всій країні",
  regional: (country) => (country === "CH" ? "у всьому кантоні" : "у всій землі"),
  partial: () => "частково",
  half: () => "пів дня",
  customary: () => "зазвичай вихідний",
  observance: () => "не для всіх вихідний",
};

export const SCOPE_HINT: Record<HolidayScope, string> = {
  national: "Вихідний у всіх регіонах країни.",
  regional: "Офіційне свято в усьому регіоні.",
  partial: "Свято лише в частині громад або для окремих груп.",
  half: "Вихідна половина дня, зазвичай з обіду.",
  customary: "Не закріплене законом, але в регіоні зазвичай не працюють.",
  observance: "Регіональне свято, яке не дає загального вихідного всім працівникам.",
};

const WEEKDAYS = ["неділя", "понеділок", "вівторок", "середа", "четвер", "п'ятниця", "субота"];
const MONTHS_GEN = ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"];

export function weekdayUk(iso: string) {
  return WEEKDAYS[new Date(`${iso}T00:00:00Z`).getUTCDay()];
}

export function dayMonthUk(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`);
  return `${date.getUTCDate()} ${MONTHS_GEN[date.getUTCMonth()]}`;
}

export function regionWord(country: CountryCode) {
  return country === "CH" ? "кантон" : "земля";
}

/** «кантону Цюрих» / «землі Баварія». */
export function regionGenitive(country: CountryCode, region: Region) {
  return `${country === "CH" ? "кантону" : "землі"} ${region.uk}`;
}

export const HOLIDAY_SOURCES: Record<CountryCode, { name: string; url: string }[]> = {
  CH: [
    { name: "BJ — Zivilprozessrecht: Verzeichnis der kantonalen Feiertage", url: "https://www.bj.admin.ch/de/zivilprozessrecht" },
    { name: "SECO — Feiertage nach Arbeitsgesetz (Art. 20a ArG)", url: "https://www.seco.admin.ch/dam/de/sd-web/kRYaojkWzLf1/ArG-Artikel-20a-SECO-AB-2012-DE.pdf" },
  ],
  DE: [
    { name: "BMI — Nationale Feiertage", url: "https://www.bmi.bund.de/DE/themen/verfassung/staatliche-symbole/nationale-feiertage/nationale-feiertage-node.html" },
  ],
  AT: [
    { name: "RIS — § 7 Arbeitsruhegesetz (Feiertage)", url: "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008541&Paragraf=7" },
  ],
};

export function getHolidayRoutes() {
  return (Object.keys(REGIONS) as CountryCode[]).flatMap((country) =>
    REGIONS[country].map((region) => `/uk/tools/holidays/${country.toLowerCase()}/${region.slug}`),
  );
}
