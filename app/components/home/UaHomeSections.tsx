import Link from "next/link";
import type { ReactNode } from "react";
import type { CountryCode } from "../../../lib/site/config";
import { categoryLabel, getListedGuides, sortByFreshness, type Guide } from "../../../lib/site/guides";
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

const stroke = { stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const ICONS: Record<string, ReactNode> = {
  letter: <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" {...stroke} /><path d="m4 7 8 6 8-6" {...stroke} /></svg>,
  calendar: <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5" {...stroke} /><path d="M3.5 10h17M8 3v4M16 3v4" {...stroke} /></svg>,
  money: <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2.5" {...stroke} /><circle cx="12" cy="12" r="2.5" {...stroke} /></svg>,
  events: <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="3" {...stroke} /><circle cx="17" cy="10" r="2.2" {...stroke} /><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M15 15c2.6-.3 4.8.8 5.5 3.5" {...stroke} /></svg>,
};

const TOOL_ROWS = [
  { href: "/uk/tools/letters", icon: "letter", title: "Лист німецькою", text: "Звільнення, оренда, Widerspruch — готовий текст", badge: "PDF" },
  { href: "/uk/tools/holidays", icon: "calendar", title: "Свята й вихідні", text: "За кантоном Швейцарії чи землею DE та AT" },
  { href: "/uk/tools/freibetrag", icon: "money", title: "Freibetrag Jobcenter", text: "Скільки заробітку не зменшує допомогу" },
  { href: "/uk/events", icon: "events", title: "Афіша подій", text: "Українські зустрічі, концерти й консультації" },
];

/** Ukrainian-only block on the /uk home: API guides and free tools as app-style rows. */
export async function UaHomeSections() {
  const guides = await getListedGuides();
  const featured = pickGuides(guides);

  return (
    <section className={styles.section} aria-labelledby="ua-lists-title">
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>Безкоштовно · українською</p>
          <DisplayTitle id="ua-lists-title" title={["Гайди", "та інструменти"]} />
        </div>
      </div>
      <div className={styles.lists}>
        {featured.length ? (
          <div>
            <div className={styles.listHead}><h3>Гайди</h3><Link href="/uk/guide" className={styles.more}>Усі {guides.length} →</Link></div>
            <ul className={styles.rows}>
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
          </div>
        ) : null}
        <div>
          <div className={styles.listHead}><h3>Інструменти</h3><Link href="/uk/tools" className={styles.more}>Усі →</Link></div>
          <ul className={styles.rows}>
            {TOOL_ROWS.map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href} className={styles.row}>
                  <span className={styles.icon}>{ICONS[tool.icon]}</span>
                  <span className={styles.rowText}><strong>{tool.title}{tool.badge ? <span className={styles.badge}>{tool.badge}</span> : null}</strong><small>{tool.text}</small></span>
                  <Chevron className={styles.chevron} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
