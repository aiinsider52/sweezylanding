import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Disclaimer, JsonLd, PageHero, SectionHead } from "../../_components/ui";
import { COUNTRIES } from "../../../../../lib/site/config";
import { HOLIDAY_SOURCES, currentYear, getNationalHolidays, getRegions, todayIso } from "../../../../../lib/site/holidays";
import { ToolCta } from "../_components/ToolCta";
import { webAppJsonLd } from "../_lib/jsonld";
import { HolidayList } from "./HolidayList";
import tools from "../tools.module.css";
import styles from "./holidays.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../../lib/social";

export const revalidate = 86400;

const DESCRIPTION =
  "Офіційні свята й вихідні для 26 кантонів Швейцарії, 16 земель Німеччини та 9 земель Австрії. Дати на цей і наступний рік, німецькі назви, де свято діє частково.";

export const metadata: Metadata = {
  title: "Свята й вихідні за кантоном і землею: Швейцарія, Німеччина, Австрія",
  description: DESCRIPTION,
  alternates: { canonical: "/uk/tools/holidays" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: "Свята за кантоном і землею — Sweezy", description: DESCRIPTION, url: "/uk/tools/holidays" },
};

export default function HolidaysPage() {
  const today = todayIso();
  const year = currentYear();
  const horizon = `${year + 1}${today.slice(4)}`;

  return (
    <div className={`wrap ${tools.page}`}>
      <div className={tools.crumbs}>
        <Breadcrumbs items={[{ name: "Головна", href: "/uk" }, { name: "Інструменти", href: "/uk/tools" }, { name: "Свята", href: "/uk/tools/holidays" }]} />
      </div>
      <JsonLd data={webAppJsonLd({ name: "Свята за кантоном і землею", path: "/uk/tools/holidays", description: DESCRIPTION })} />

      <PageHero
        kicker="Інструменти · 51 регіон"
        title={<>Свята <span className="mark">твого регіону</span></>}
        lead={`Офіційні вихідні на ${year} і ${year + 1} рік. У Швейцарії більшість свят встановлює кантон, у Німеччині та Австрії — країна й федеральна земля. Оберіть свій регіон.`}
      >
        <nav className={styles.countryNav} aria-label="Країни">
          {COUNTRIES.map((country) => (
            <a key={country.code} href={`#${country.slug}`}>{country.code} · {country.name}</a>
          ))}
        </nav>
      </PageHero>

      {COUNTRIES.map((country) => {
        const regions = getRegions(country.code);
        const upcoming = [...getNationalHolidays(country.code, year), ...getNationalHolidays(country.code, year + 1)].filter(
          (holiday) => holiday.date >= today && holiday.date < horizon,
        );
        return (
          <section key={country.code} id={country.slug} className={styles.countrySection} aria-labelledby={`h-${country.slug}`}>
            <SectionHead title={<span id={`h-${country.slug}`}>{country.name} · {regions.length} {country.regionsWord}</span>} />
            <ul role="list" className={styles.regions}>
              {regions.map((region) => (
                <li key={region.code}>
                  <Link href={`/uk/tools/holidays/${country.slug}/${region.slug}`} className={styles.regionLink}>
                    <span className={styles.regionCode}>{region.code}</span>
                    <span className={styles.regionName}>{region.uk}</span>
                    <span className={styles.regionDe} lang="de">{region.de}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className={styles.subhead}>
              {country.code === "CH" ? "Вихідні в усіх кантонах" : "Вихідні по всій країні"} · наступні 12 місяців
            </h3>
            <HolidayList holidays={upcoming} country={country.code} />
            {country.code === "AT" ? (
              <p className={`${styles.footnote} ${tools.sources}`}>
                Страсна п&apos;ятниця в Австрії з 2019 року не є загальним вихідним. Натомість працівник може раз на рік сам обрати один день відпустки як «особистий вихідний» (persönlicher Feiertag), письмово попередивши роботодавця щонайменше за 3 місяці.
              </p>
            ) : null}
            {country.code === "CH" ? (
              <p className={`${styles.footnote} ${tools.sources}`}>
                У всіх кантонах вихідні лише чотири дні: Новий рік, Вознесіння, 1 серпня і Різдво. Решта свят залежить від кантону — відкрийте свій, щоб побачити повний список.
              </p>
            ) : null}
          </section>
        );
      })}

      <section className={tools.section} aria-labelledby="sources">
        <SectionHead title={<span id="sources">Джерела</span>} />
        <div className={tools.sources}>
          <p className={styles.footnote}>
            Перелік зведено з офіційних джерел станом на 17.12.2026. В окремих громадах можуть діяти додаткові місцеві свята, а роботодавець або колективна угода можуть давати більше вихідних.
          </p>
          <ul>
            {COUNTRIES.flatMap((country) => HOLIDAY_SOURCES[country.code]).map((source) => (
              <li key={source.url}><a href={source.url} rel="noopener noreferrer" target="_blank">{source.name}</a></li>
            ))}
          </ul>
        </div>
      </section>

      <div className={tools.section}>
        <Disclaimer>Орієнтовний перелік, не юридична консультація. Для строків у суді чи установі перевірте свята свого кантону або землі в офіційному джерелі.</Disclaimer>
      </div>

      <ToolCta
        title="Свята твого кантону — у застосунку"
        text="Sweezy показує наступне свято й вихідні для кантону Швейцарії або землі Німеччини й Австрії, яку ви обрали."
        cta="holidays-app-store"
      />
    </div>
  );
}
