import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "../../components/seo/JsonLd";
import { ArrowUpRight, DisplayTitle, kit } from "../../components/kit/Kit";
import styles from "./status.module.css";

const BASE_URL = "https://www.sweezy.world";
const URL = `${BASE_URL}/uk/status-s-updates`;

const updates = [
  {
    date: "2026-08-03",
    label: "ПЕРЕВІРЕНО",
    title: "Статус S залишається чинним до 4 березня 2027 року",
    summary:
      "Федеральні правила захисту для людей з України продовжують діяти. Ваші конкретні права, виплати та обов’язки залежать від кантону, громади й особистої ситуації.",
    action: "Перевірте строк дії документа та повідомлення вашого кантону. Не відкладайте страхування, реєстрацію адреси й повідомлення про зміни.",
    sourceName: "Державний секретаріат з питань міграції (SEM)",
    sourceUrl: "https://www.sem.admin.ch/sem/de/home/sem/aktuell/ukraine-hilfe.html",
  },
  {
    date: "2026-06-19",
    label: "КОНСУЛЬТАЦІЯ",
    title: "Майбутнє після березня 2027 року ще не є остаточним рішенням",
    summary:
      "Федеральна рада відкрила консультацію щодо подальшого регулювання. Пропозиції та сценарії консультації не слід подавати як уже ухвалені правила.",
    action: "Не змінюйте важливі рішення лише через заголовки в медіа. Чекайте фінального рішення та перевіряйте першоджерело.",
    sourceName: "Федеральна рада Швейцарії",
    sourceUrl: "https://www.bk.admin.ch/de/newnsb/0oWuu8LZli5y",
  },
  {
    date: "2025-11-01",
    label: "ЧИННЕ ПРАВИЛО",
    title: "Для нових заяв враховується останній регіон проживання в Україні",
    summary:
      "Для заяв, поданих після 1 листопада 2025 року, SEM оцінює потребу в захисті з урахуванням останнього регіону проживання. Рішення залишається індивідуальним.",
    action: "Підготуйте правдиву послідовну інформацію про останнє місце проживання та документи, що її підтверджують.",
    sourceName: "SEM: інформація для осіб зі статусом S",
    sourceUrl: "https://www.sem.admin.ch/sem/de/home/themen/aufenthalt/nicht_eu_efta/ausweis_s__schutzbeduerftige.html",
  },
] as const;

export const metadata: Metadata = {
  title: "Статус S у Швейцарії: оновлення правил 2026–2027",
  description:
    "Хронологія перевірених змін щодо статусу S для українців у Швейцарії: що вже діє, що лише обговорюється та що робити далі.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Статус S: перевірені оновлення правил",
    description: "Чинні рішення, консультації та практичні наступні кроки для українців у Швейцарії.",
    url: URL,
    type: "website",
    locale: "uk_UA",
  },
};

export default function StatusSUpdatesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: metadata.title,
    description: metadata.description,
    url: URL,
    inLanguage: "uk-UA",
    dateModified: updates[0].date,
    publisher: { "@type": "Organization", name: "Sweezy", url: BASE_URL },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: updates.map((update, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Thing",
          name: update.title,
          description: update.summary,
          url: update.sourceUrl,
        },
      })),
    },
  };

  return (
    <main lang="uk" className={styles.page}>
      <JsonLd data={schema} />
      <article className={styles.wrap}>
        <Link href="/uk/blog" className={styles.back}>
          ← Усі гіди
        </Link>

        <header className={styles.head}>
          <p className={kit.kicker}>STATUS S · LIVE TRACKER</p>
          <DisplayTitle as="h1" size="page" title={["Статус S: що змінилося", "і що діє зараз"]} />
          <p className={`${kit.sub} ${styles.lead}`}>
            Коротка відповідь: статус S чинний до 4 березня 2027 року. Рішення про період після цієї дати ще не остаточне. Нижче — тільки перевірені події, першоджерела й конкретні наступні кроки.
          </p>
          <div className={styles.chips}>
            <span className={styles.chipLime}>Оновлено 3 серпня 2026</span>
            <span className={styles.chip}>Юрисдикція: Швейцарія</span>
            <span className={styles.chip}>Для людей з України</span>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="updates-heading">
          <DisplayTitle id="updates-heading" title="Хронологія" />
          <div className={styles.timeline}>
            {updates.map((update, index) => (
              <article key={`${update.date}-${update.title}`} className={styles.update} data-tone={index === 0 ? "dark" : undefined}>
                <div className={styles.updateSide}>
                  <span className={styles.label}>{update.label}</span>
                  <time dateTime={update.date} className={styles.date}>{update.date.split("-").reverse().join(".")}</time>
                  <span className={styles.index}>0{index + 1}</span>
                </div>
                <div className={styles.updateBody}>
                  <h3 className={styles.updateTitle}>{update.title}</h3>
                  <p className={styles.summary}>{update.summary}</p>
                  <div className={styles.action}>
                    <p className={styles.actionLabel}>ЩО РОБИТИ</p>
                    <p className={styles.actionText}>{update.action}</p>
                  </div>
                  <a href={update.sourceUrl} target="_blank" rel="noreferrer noopener" className={styles.source}>
                    {update.sourceName} →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.links}>
          <Link href="/uk/blog/status-s-shveytcariya-povnyy-gid" className={`${kit.tile} ${styles.linkTile}`} data-tone="dark">
            <span className={kit.tileTop}>
              <span className={styles.linkLabel}>ПОВНИЙ ГІД</span>
              <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>
            </span>
            <h2 className={styles.linkTitle}>Статус S: права, документи, робота й страхування</h2>
          </Link>
          <Link href="/uk/blog/status-s-pislya-bereznya-2027" className={`${kit.tile} ${styles.linkTile}`}>
            <span className={kit.tileTop}>
              <span className={styles.linkLabel}>ПІСЛЯ 2027</span>
              <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>
            </span>
            <h2 className={styles.linkTitle}>Що відомо про сценарії після березня 2027</h2>
          </Link>
        </section>

        <p className={styles.disclaimer}>
          Sweezy — практичний путівник, не державний орган і не персональна юридична консультація. Для рішення у вашій справі перевіряйте відповідальний кантон та SEM.
        </p>
      </article>
    </main>
  );
}
