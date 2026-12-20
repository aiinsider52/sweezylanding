/**
 * Festive season (1 December – 7 January): garland, snow, the Christmas-market ribbon,
 * the holiday block and the New Year block. Pages are cached, so the season is decided
 * in the browser: a tiny inline script sets <html data-season="on"> before first paint
 * and CSS shows or hides the festive parts. Nothing needs to be deployed on 1 December
 * or removed on 8 January.
 */

import type { CountryCode } from "./config";
import { getHolidaysInWindow, todayIso, type SeasonHoliday } from "./holidays";

export const SEASON_ATTRIBUTE = "data-season";

/** True from 1 December to 7 January inclusive (local calendar date). */
export function isFestiveSeason(date: Date = new Date()) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 7);
}

/**
 * Runs inline in <head>. Also honours ?season=on / ?season=off for previews.
 * Keep it dependency-free: it is stringified, not bundled.
 */
export const SEASON_BOOTSTRAP = `(function(){try{var d=new Date(),m=d.getMonth(),on=m===11||(m===0&&d.getDate()<=7);var q=/[?&]season=(on|off)\\b/.exec(location.search);if(q)on=q[1]==="on";if(on)document.documentElement.setAttribute("${SEASON_ATTRIBUTE}","on")}catch(e){}})();`;

/** The year being welcomed: next year in December, the current one in early January. */
export function newYearNumber(date: Date = new Date()) {
  return date.getMonth() === 0 ? date.getFullYear() : date.getFullYear() + 1;
}

/** Whole days until 1 January (0 once it has come). */
export function daysToNewYear(date: Date = new Date()) {
  const target = new Date(newYearNumber(date), 0, 1);
  return Math.max(0, Math.ceil((target.getTime() - date.getTime()) / 86_400_000));
}

// ---------------------------------------------------------------- events

type FestiveEvent = { title: string; description?: string | null };

const MARKET = /ярмар|markt|märt|christkind|weihnachtszauber|wienachts|noël|sternenmarkt|advent/i;
const UKRAINIAN_CHRISTMAS = /різдв|коляд|вертеп|щедр/i;

/** Christmas markets, by title or the start of the description. */
export function isChristmasMarket(event: FestiveEvent) {
  return MARKET.test(event.title) || MARKET.test((event.description ?? "").slice(0, 160));
}

/** Ukrainian Christmas services, concerts and carol evenings (not markets). */
export function isUkrainianChristmas(event: FestiveEvent) {
  return !isChristmasMarket(event) && UKRAINIAN_CHRISTMAS.test(event.title);
}

export type SeasonFilter = "" | "markets" | "ukr";

export function matchesSeason(event: FestiveEvent, filter: SeasonFilter) {
  if (filter === "markets") return isChristmasMarket(event);
  if (filter === "ukr") return isUkrainianChristmas(event);
  return true;
}

// ---------------------------------------------------------------- holidays block

export type SeasonDayStatus = "off" | "short" | "partial";

export type SeasonDay = {
  date: string;
  name: string;
  status: SeasonDayStatus;
  note: string;
};

const REGION_WORDS: Record<CountryCode, string> = { CH: "кантонів", DE: "земель", AT: "земель" };

/** «у кантоні Женева», «у землях Баден-Вюртемберг, Баварія та Саксонія-Ангальт». */
function onlyIn(country: CountryCode, names: string[]) {
  const single = country === "CH" ? "кантоні" : "землі";
  const many = country === "CH" ? "кантонах" : "землях";
  if (names.length === 1) return `у ${single} ${names[0]}`;
  return `у ${many} ${names.slice(0, -1).join(", ")} та ${names[names.length - 1]}`;
}

/** Christmas Eve and New Year's Eve are not public holidays, but most offices close early. */
const EVES: Record<CountryCode, Record<"24" | "31", string>> = {
  CH: {
    "24": "Офіційно не свято. Багато установ і магазинів працюють лише до обіду.",
    "31": "Офіційно не свято. Багато установ працюють лише до обіду.",
  },
  DE: {
    "24": "Офіційно не свято. Магазини зачиняються о 14:00, більшість установ не працює.",
    "31": "Офіційно не свято. Багато установ і магазинів зачиняються раніше.",
  },
  AT: {
    "24": "Офіційно не свято. Магазини працюють до 14:00.",
    "31": "Офіційно не свято. Багато установ і магазинів зачиняються раніше.",
  },
};

/** The season window that contains `now`: 24 December to 6 January. */
export function seasonWindow(now: Date = new Date()) {
  const today = todayIso(now);
  const year = Number(today.slice(0, 4));
  const startYear = today.slice(5, 7) === "01" ? year - 1 : year;
  return { from: `${startYear}-12-24`, to: `${startYear + 1}-01-06` };
}

export function seasonDays(country: CountryCode, now: Date = new Date()): SeasonDay[] {
  const { from, to } = seasonWindow(now);
  const startYear = from.slice(0, 4);
  const regionsGen = REGION_WORDS[country];
  const holidays: SeasonDay[] = getHolidaysInWindow(country, from, to).map((holiday: SeasonHoliday) => {
    const everywhere = holiday.daysOff === holiday.totalRegions;
    return {
      date: holiday.date,
      name: holiday.uk,
      status: everywhere ? "off" : "partial",
      note: everywhere
        ? "Установи, банки й більшість магазинів зачинені."
        : holiday.daysOff <= 3
          ? `Вихідний лише ${onlyIn(country, holiday.regions)}.`
          : `Вихідний у ${holiday.daysOff} з ${holiday.totalRegions} ${regionsGen}.`,
    };
  });
  const eves: SeasonDay[] = [
    { date: `${startYear}-12-24`, name: "Святвечір", status: "short", note: EVES[country]["24"] },
    { date: `${startYear}-12-31`, name: "Останній день року", status: "short", note: EVES[country]["31"] },
  ];
  return [...eves, ...holidays].sort((a, b) => a.date.localeCompare(b.date) || (a.status === "short" ? -1 : 1));
}

/** RFC 5545 line folding: at most 75 octets per line, never splitting a character. */
function fold(line: string) {
  const out: string[] = [];
  let current = "";
  let bytes = 0;
  for (const char of Array.from(line)) {
    const code = char.codePointAt(0) ?? 0;
    const size = code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4;
    if (bytes + size > (out.length ? 74 : 75)) {
      out.push(current);
      current = "";
      bytes = 0;
    }
    current += char;
    bytes += size;
  }
  out.push(current);
  return out.join("\r\n ");
}

/** All-day .ics entries for the selected country, so the dates land in the visitor's calendar. */
export function seasonCalendar(country: CountryCode, countryName: string, days: SeasonDay[]) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const label: Record<SeasonDayStatus, string> = { off: "вихідний", short: "скорочений день", partial: "вихідний частково" };
  const escape = (text: string) => text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const events = days.map((day, index) => {
    const start = day.date.replace(/-/g, "");
    const next = new Date(`${day.date}T00:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 1);
    const end = next.toISOString().slice(0, 10).replace(/-/g, "");
    return [
      "BEGIN:VEVENT",
      `UID:${start}-${country.toLowerCase()}-${index}@sweezy.world`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      fold(`SUMMARY:${escape(`${day.name} (${label[day.status]}) — ${countryName}`)}`),
      fold(`DESCRIPTION:${escape(`${day.note} Джерело: sweezy.world/uk/tools/holidays`)}`),
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    ].join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sweezy//Holidays//UK", "CALSCALE:GREGORIAN", ...events, "END:VCALENDAR", ""].join("\r\n");
}
