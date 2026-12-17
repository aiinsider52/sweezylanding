import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, Disclaimer, JsonLd, PageHero, SectionHead } from "../../../../_components/ui";
import { COUNTRIES, getCountry, plural } from "../../../../../../../lib/site/config";
import {
  HOLIDAY_SOURCES,
  REGIONS,
  currentYear,
  dayMonthUk,
  daysBetween,
  getHolidays,
  getNextDayOff,
  getRegion,
  regionGenitive,
  todayIso,
  weekdayUk,
} from "../../../../../../../lib/site/holidays";
import { ToolCta } from "../../../_components/ToolCta";
import { webAppJsonLd } from "../../../_lib/jsonld";
import { HolidayList, ScopeLegend } from "../../HolidayList";
import tools from "../../../tools.module.css";
import styles from "../../holidays.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../../../../lib/social";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRIES.flatMap((country) => REGIONS[country.code].map((region) => ({ country: country.slug, region: region.slug })));
}

function resolve(params: { country: string; region: string }) {
  const country = COUNTRIES.find((item) => item.slug === params.country);
  if (!country) return null;
  const region = getRegion(country.code, params.region);
  if (!region) return null;
  return { country, region };
}

/** Feature next year's list once the current year is nearly over. */
function focusYear() {
  const today = todayIso();
  const year = Number(today.slice(0, 4));
  return Number(today.slice(5, 7)) >= 10 ? year + 1 : year;
}

export function generateMetadata({ params }: { params: { country: string; region: string } }): Metadata {
  const resolved = resolve(params);
  if (!resolved) return {};
  const { country, region } = resolved;
  const path = `/uk/tools/holidays/${country.slug}/${region.slug}`;
  const year = focusYear();
  const title = `Свята ${regionGenitive(country.code, region)} ${year} — вихідні дні`;
  const description = `Офіційні свята й вихідні ${regionGenitive(country.code, region)} (${region.de}, ${country.name}) на ${year - 1}–${year + 1}: дати, дні тижня, німецькі назви і де свято діє лише частково.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
    images: [DEFAULT_OG_IMAGE], title, description, url: path },
  };
}

export default function RegionHolidaysPage({ params }: { params: { country: string; region: string } }) {
  const resolved = resolve(params);
  if (!resolved) notFound();
  const { country, region } = resolved;
  const countryInfo = getCountry(country.code)!;
  const path = `/uk/tools/holidays/${country.slug}/${region.slug}`;
  const today = todayIso();
  const year = currentYear();
  const remaining = getHolidays(country.code, region.code, year).filter((holiday) => holiday.date >= today);
  const nextYear = getHolidays(country.code, region.code, year + 1);
  const next = getNextDayOff(country.code, region.code, today);
  const days = next ? daysBetween(today, next.date) : 0;
  const siblings = REGIONS[country.code];
  const description = `Свята й вихідні ${regionGenitive(country.code, region)} на ${year} і ${year + 1} рік.`;

  return (
    <div className={`wrap ${tools.page}`}>
      <div className={tools.crumbs}>
        <Breadcrumbs
          items={[
            { name: "Головна", href: "/uk" },
            { name: "Інструменти", href: "/uk/tools" },
            { name: "Свята", href: "/uk/tools/holidays" },
            { name: region.uk, href: path },
          ]}
        />
      </div>
      <JsonLd data={webAppJsonLd({ name: `Свята ${regionGenitive(country.code, region)}`, path, description })} />

      <PageHero
        kicker={<>{countryInfo.name} · {country.code === "CH" ? "кантон" : "земля"} <span lang="de">{region.de}</span></>}
        title={<>Свята {country.code === "CH" ? "кантону" : "землі"} <span className="mark">{region.uk}</span></>}
        lead={`Офіційні вихідні на ${year} і ${year + 1} рік: дата, день тижня, назва німецькою й українською. Позначки показують, де свято діє не для всіх.`}
      />

      {next ? (
        <div className={styles.next} role="status">
          <span className={styles.nextLabel}>Наступний вихідний</span>
          <span className={styles.nextName}>{next.uk}</span>
          <span className={styles.nextWhen}>
            {dayMonthUk(next.date)} {next.date.slice(0, 4)}, {weekdayUk(next.date)} · <span lang="de">{next.de}</span>
          </span>
          <span className={styles.nextDays}>
            {days === 0 ? "сьогодні" : days === 1 ? "завтра" : `через ${days} ${plural(days, ["день", "дні", "днів"])}`}
          </span>
        </div>
      ) : null}

      {remaining.length ? (
        <section aria-labelledby="year-current">
          <h2 id="year-current" className={styles.yearTitle}>
            {year}
            <small>Свята, що залишилися цього року</small>
          </h2>
          <HolidayList holidays={remaining} country={country.code} today={today} />
        </section>
      ) : null}

      <section aria-labelledby="year-next">
        <h2 id="year-next" className={styles.yearTitle}>
          {year + 1}
          <small>{nextYear.length} {plural(nextYear.length, ["свято", "свята", "свят"])} у календарі</small>
        </h2>
        <HolidayList holidays={nextYear} country={country.code} />
      </section>

      <section className={tools.section} aria-labelledby="legend">
        <SectionHead title={<span id="legend">Що означають позначки</span>} />
        <ScopeLegend country={country.code} />
        <p className={`${styles.footnote} ${tools.sources}`}>
          {country.code === "CH"
            ? "Окремі громади й міста мають власні місцеві свята (наприклад, Sechseläuten у Цюриху чи Fasnacht). Тут їх немає."
            : country.code === "DE"
              ? "Неділі й свята, що припадають на неділю, у Німеччині не переносяться на понеділок."
              : "Свята, що припадають на неділю, в Австрії не переносяться на інший день."}{" "}
          Роботодавець або колективна угода можуть давати додаткові вихідні.
        </p>
      </section>

      <section className={tools.section} aria-labelledby="siblings">
        <SectionHead
          title={<span id="siblings">{country.code === "CH" ? "Інші кантони" : "Інші землі"}</span>}
          href={`/uk/tools/holidays#${country.slug}`}
          linkLabel="Усі регіони"
        />
        <ul role="list" className={styles.regions}>
          {siblings.map((item) => (
            <li key={item.code}>
              <Link
                href={`/uk/tools/holidays/${country.slug}/${item.slug}`}
                className={styles.regionLink}
                aria-current={item.code === region.code ? "page" : undefined}
              >
                <span className={styles.regionCode}>{item.code}</span>
                <span className={styles.regionName}>{item.uk}</span>
                <span className={styles.regionDe} lang="de">{item.de}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={tools.section} aria-labelledby="sources">
        <SectionHead title={<span id="sources">Джерела</span>} />
        <div className={tools.sources}>
          <p className={styles.footnote}>Станом на 17.12.2026.</p>
          <ul>
            {HOLIDAY_SOURCES[country.code].map((source) => (
              <li key={source.url}><a href={source.url} rel="noopener noreferrer" target="_blank">{source.name}</a></li>
            ))}
          </ul>
        </div>
      </section>

      <div className={tools.section}>
        <Disclaimer>Орієнтовний перелік, не юридична консультація. Для строків у суді чи установі перевірте свята в офіційному джерелі свого кантону або землі.</Disclaimer>
      </div>

      <ToolCta
        title={`Свята ${regionGenitive(country.code, region)} — у застосунку`}
        text="Sweezy показує наступне свято й усі вихідні для регіону, який ви обрали."
        cta={`holidays-${country.slug}-${region.slug}-app-store`}
      />
    </div>
  );
}
