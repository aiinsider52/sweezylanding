import Link from "next/link";
import type { CountryCode } from "../../../lib/site/config";
import { categoryLabel, getListedGuides, guideExcerpt, sortByFreshness, type Guide } from "../../../lib/site/guides";
import { getUpcomingEvents } from "../../../lib/site/events";
import { TOOLS } from "../../../lib/site/tools-list";
import { SweezyCompanion } from "../SweezyCompanion";
import styles from "./home.module.css";

const COUNTRY_ORDER: CountryCode[] = ["CH", "DE", "AT"];

/** One guide per country first, then the next Swiss one: the audience is mostly in Switzerland. */
function pickGuides(guides: Guide[]) {
  const sorted = sortByFreshness(guides);
  const picked: Guide[] = [];
  for (const code of COUNTRY_ORDER) {
    const guide = sorted.find((item) => item.country_code === code);
    if (guide) picked.push(guide);
  }
  const extra = sorted.find((item) => item.country_code === "CH" && !picked.includes(item));
  if (extra) picked.splice(1, 0, extra);
  return picked.slice(0, 4);
}

/** Ukrainian-only blocks on the /uk home: API guides, tools and the events board. */
export async function UaHomeSections() {
  const [guides, events] = await Promise.all([getListedGuides(), getUpcomingEvents({ limit: 3 })]);
  const featured = pickGuides(guides);

  return (
    <>
      {featured.length ? (
        <section className={styles.section} aria-labelledby="ua-guides-title">
          <div className={styles.head}>
            <div>
              <p className={styles.eyebrow}>Гайди Sweezy · CH · DE · AT</p>
              <h2 id="ua-guides-title" className={styles.title}>Покрокові гайди <span className={styles.mark}>українською</span></h2>
            </div>
            <Link href="/uk/guide" className={styles.more}>Усі {guides.length} гайдів →</Link>
          </div>
          <ul className={styles.grid4}>
            {featured.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/uk/guide/${guide.slug}`} className={styles.card}>
                  <span className={styles.cardMeta}>{guide.country_code} · {categoryLabel(guide.category)}<i aria-hidden="true">↗</i></span>
                  <h3>{guide.title}</h3>
                  <p>{guideExcerpt(guide, 110)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={styles.section} aria-labelledby="ua-tools-title">
        <div className={styles.head}>
          <div>
            <p className={styles.eyebrow}>Інструменти · безкоштовно</p>
            <h2 id="ua-tools-title" className={styles.title}>Лист німецькою, свята, Freibetrag</h2>
          </div>
          <Link href="/uk/tools" className={styles.more}>Усі інструменти →</Link>
        </div>
        <ul className={styles.grid4}>
          {TOOLS.map((tool, index) => (
            <li key={tool.href}>
              <Link href={tool.href} className={`${styles.card} ${index === 0 ? styles.cardAccent : ""}`}>
                <span className={styles.cardMeta}>{tool.countries.join(" · ")}<i aria-hidden="true">↗</i></span>
                <h3>{tool.title}</h3>
                <p>{tool.text}</p>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/uk/tools" className={`${styles.card} ${styles.cardMuted}`}>
              <span className={styles.cardMeta}>Скоро<i aria-hidden="true">↗</i></span>
              <h3>Розбір Lohnabrechnung</h3>
              <p>Орієнтовні розрахунки й шаблони. Не юридична консультація.</p>
            </Link>
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="ua-events-title">
        <div className={styles.events}>
          <div className={styles.communityCard}>
            <div>
              <p className={styles.eyebrow}>Афіша Sweezy · CH · DE · AT</p>
              <h2 id="ua-events-title" className={styles.bannerTitle}>
                {events.length ? "Найближчі українські події" : "Українські події поруч"}
              </h2>
              <p className={styles.bannerBody}>
                {events.length
                  ? events.map((event) => event.title).join(" · ")
                  : "Зустрічі, концерти, дитячі заняття й консультації. Фільтр за містом, радіусом і датою."}
              </p>
            </div>
            <Link href="/uk/events" className={styles.more}>Відкрити афішу ↗</Link>
            <SweezyCompanion locale="uk" pose="community" className={styles.communityArt} sizes="190px" />
          </div>
          <div className={styles.channels}>
            <Link href="/uk/events/add" className={styles.channel}><span><small>Безкоштовно</small><strong>Додати подію</strong></span><i aria-hidden="true">↗</i></Link>
            <Link href="/uk/events/promote" className={styles.channel}><span><small>Від 19 CHF / 19 € за тиждень</small><strong>Підняти подію вгору</strong></span><i aria-hidden="true">↗</i></Link>
          </div>
        </div>
      </section>
    </>
  );
}
