import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenText, CalendarBlank, Calculator, EnvelopeSimple, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { COUNTRIES, type CountryCode } from "../../../lib/site/config";
import { eventDateParts, eventRangeLabel, findCity, getUpcomingEvents, isMultiDay, isRunning, type SiteEvent } from "../../../lib/site/events";
import { categoryLabel, getListedGuides, sortByFreshness, type Guide } from "../../../lib/site/guides";
import { dayMonthUk, getNextDayOff, todayIso } from "../../../lib/site/holidays";
import { LETTER_TEMPLATES } from "../../../lib/site/letters";
import { Chevron, DisplayTitle } from "./LandingPage";
import styles from "./home.module.css";

const COUNTRY_ORDER: CountryCode[] = ["CH", "DE", "AT"];

/** One guide per country first, then more Swiss ones: the audience is mostly in Switzerland. */
function pickGuides(guides: Guide[]) {
  const sorted = sortByFreshness(guides);
  const picked: Guide[] = [];
  for (const code of COUNTRY_ORDER) {
    const guide = sorted.find((item) => item.country_code === code);
    if (guide) picked.push(guide);
  }
  for (const guide of sorted) {
    if (picked.length >= 5) break;
    if (guide.country_code === "CH" && !picked.includes(guide)) picked.splice(1, 0, guide);
  }
  return picked.slice(0, 5);
}

/** Up to three community events first (the reason people come), then markets that are open now. */
function pickHomeEvents(events: SiteEvent[]) {
  const singles = events.filter((event) => !isMultiDay(event)).slice(0, 3);
  const markets = events.filter((event) => isMultiDay(event));
  return [...singles, ...markets].slice(0, 6);
}

function HomeEventCard({ event }: { event: SiteEvent }) {
  const running = isRunning(event);
  const leaf = eventDateParts(running && event.ends_at ? event.ends_at : event.starts_at);
  const city = findCity(event.city);
  const when = isMultiDay(event) ? eventRangeLabel(event) : `${eventDateParts(event.starts_at).weekday}, ${eventDateParts(event.starts_at).time}`;
  return (
    <li>
      <Link href={`/uk/events#event-${event.id}`} className={styles.eventCard}>
        <span className={styles.eventLeaf} data-running={running ? "true" : undefined} aria-hidden="true">
          <small>{running ? "до" : leaf.month}</small>
          <b>{leaf.day}</b>
          <small>{running ? leaf.month : leaf.weekday}</small>
        </span>
        <span className={styles.eventText}>
          {running ? <em className={styles.eventLive}>Вже триває</em> : null}
          <strong>{event.title}</strong>
          <small>{[city ? city.uk : event.city, when].filter(Boolean).join(" · ")}</small>
        </span>
        <ArrowUpRight className={styles.eventArrow} size={16} weight="bold" aria-hidden="true" />
      </Link>
    </li>
  );
}

/** Ukrainian noun form for a count: 1 гайд, 2 гайди, 5 гайдів. */
function plural(count: number, one: string, few: string, many: string) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

/** Ukrainian-only block on the /uk home: the guide library and four tools with live figures. */
export async function UaHomeSections() {
  const [guides, events] = await Promise.all([getListedGuides(), getUpcomingEvents({ limit: 500 })]);
  const featured = pickGuides(guides);
  const homeEvents = pickHomeEvents(events);
  const dayOff = getNextDayOff("CH", "ZH", todayIso());
  const letters = LETTER_TEMPLATES.length;

  const tools = [
    {
      href: "/uk/tools/letters",
      icon: <EnvelopeSimple size={22} weight="bold" />,
      label: "Лист німецькою",
      value: `${letters} ${plural(letters, "шаблон", "шаблони", "шаблонів")}`,
      note: "Звільнення, оренда, Widerspruch — готовий текст і PDF",
      tone: "dark",
    },
    {
      href: "/uk/tools/holidays",
      icon: <CalendarBlank size={22} weight="bold" />,
      label: "Свята й вихідні",
      value: dayOff ? dayMonthUk(dayOff.date) : "26 кантонів",
      note: dayOff ? `Наступний вихідний у Цюриху: ${dayOff.uk}` : "Офіційні свята за кантоном чи землею",
      tone: "soft",
    },
    {
      href: "/uk/tools/freibetrag",
      icon: <Calculator size={22} weight="bold" />,
      label: "Freibetrag Jobcenter",
      value: "100 €",
      note: "Перші 100 € заробітку не зменшують Bürgergeld",
      tone: "soft",
    },
    {
      href: "/uk/events",
      icon: <UsersThree size={22} weight="bold" />,
      label: "Афіша подій",
      value: events.length ? `${events.length} ${plural(events.length, "подія", "події", "подій")}` : "CH · DE · AT",
      note: "Українські зустрічі, концерти й консультації поруч",
      tone: "soft",
    },
  ];

  return (
    <section className={styles.section} aria-labelledby="ua-lists-title">
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>Безкоштовно · українською</p>
          <DisplayTitle id="ua-lists-title" title={["Гайди", "та інструменти"]} />
        </div>
        <p className={styles.sub}>Покрокові гайди з офіційними джерелами та інструменти, що рахують і пишуть за вас.</p>
      </div>

      <div className={styles.bento}>
        <article className={styles.library}>
          <header className={styles.libraryHead}>
            <span className={styles.libraryIcon} aria-hidden="true"><BookOpenText size={22} weight="bold" /></span>
            <h3>Гайди</h3>
            <Link href="/uk/guide" className={styles.pill}>Усі гайди <ArrowRight size={14} weight="bold" aria-hidden="true" /></Link>
          </header>

          <div className={styles.libraryStat}>
            <strong>{guides.length}</strong>
            <p>{plural(guides.length, "покроковий гайд", "покрокові гайди", "покрокових гайдів")} українською: документи, робота, житло, банки, страхування.</p>
          </div>

          <ul className={styles.countryChips} aria-label="Гайди за країнами">
            {COUNTRIES.map((country) => {
              const count = guides.filter((guide) => guide.country_code === country.code).length;
              return (
                <li key={country.code}>
                  <Link href={`/uk/guide#${country.slug}`}>
                    <b>{country.code}</b>
                    {country.name}
                    <span>{count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {featured.length ? (
            <ul className={styles.libraryRows}>
              {featured.map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/uk/guide/${guide.slug}`} className={styles.row}>
                    <span className={styles.icon} aria-hidden="true">{guide.country_code}</span>
                    <span className={styles.rowText}><strong>{guide.title}</strong><small>{categoryLabel(guide.category)}</small></span>
                    <Chevron className={styles.chevron} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </article>

        <ul className={styles.tools} aria-label="Інструменти">
          {tools.map((tool) => (
            <li key={tool.href}>
              <Link href={tool.href} className={styles.tool} data-tone={tool.tone}>
                <span className={styles.toolTop}>
                  <span className={styles.toolIcon} aria-hidden="true">{tool.icon}</span>
                  <span className={styles.toolArrow} aria-hidden="true"><ArrowUpRight size={16} weight="bold" /></span>
                </span>
                <span className={styles.toolLabel}>{tool.label}</span>
                <strong className={styles.toolValue}>{tool.value}</strong>
                <span className={styles.toolNote}>{tool.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {homeEvents.length ? (
        <div className={styles.eventsBlock}>
          <header className={styles.eventsHead}>
            <h3>Найближчі події</h3>
            <Link href="/uk/events" className={styles.pill}>Уся афіша <ArrowRight size={14} weight="bold" aria-hidden="true" /></Link>
          </header>
          <ul className={styles.eventsGrid}>
            {homeEvents.map((event) => <HomeEventCard key={event.id} event={event} />)}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
