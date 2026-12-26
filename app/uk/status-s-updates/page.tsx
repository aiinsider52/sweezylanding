import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "../../components/seo/JsonLd";
import { ArrowUpRight, DisplayTitle, kit } from "../../components/kit/Kit";
import styles from "./status.module.css";

const BASE_URL = "https://www.sweezy.world";
const URL = `${BASE_URL}/uk/status-s-updates`;

const REVISED = "2026-12-26";

const updates = [
  {
    date: "2026-11-27",
    label: "ДОЗВІЛ B",
    title: "Після п’яти років статусу S з’являється право на дозвіл B",
    summary:
      "SEM опублікував пояснення для людей, які наближаються до п’яти років у Швейцарії. Перші досягнуть цього строку в березні 2027 року. Дозвіл B прив’язаний до статусу S і згасає, якщо статус скасують. Кантон перевіряє право на нього сам, під час продовження посвідчення.",
    action: "Порахуйте свої п’ять років від рішення SEM і стежте за листами кантону. Для незалежного дозволу B потрібна окрема заява.",
    sourceName: "SEM: дозвіл B через п’ять років (PDF, німецькою)",
    sourceUrl: "https://www.sem.admin.ch/dam/de/sd-web/hEpK63eVmP76/schutzstatus-s-b-bewilligung-nach-5-jahren-d.pdf",
  },
  {
    date: "2026-11-11",
    label: "ЗАКОНОПРОЄКТ",
    title: "Поїздки за кордон без дозволу мають зберегти",
    summary:
      "Федеральна рада передала парламенту законопроєкт: люди з України зі статусом S і надалі зможуть їздити за кордон і повертатися без окремого дозволу. В Україні, як і раніше, можна бути до 15 днів на пів року.",
    action: "Плануючи поїздку, рахуйте дні за чинним правилом і зберігайте квитки.",
    sourceName: "SEM: повідомлення від 11 листопада 2026 року",
    sourceUrl: "https://www.sem.admin.ch/de/newnsb/Oq0CiNf6IUcX",
  },
  {
    date: "2026-08-20",
    label: "ЧИННЕ ПРАВИЛО",
    title: "Для нових заяв важливе виконання військових обов’язків",
    summary:
      "Якщо людина має військові обов’язки в Україні, статус S вона отримає, лише коли їх виконує. Правило діє для заяв, поданих із 20 серпня 2026 року. На людей, які вже мають статус S, воно не поширюється.",
    action: "Якщо плануєте нову заяву й маєте військові обов’язки, підготуйте військові документи. У разі відмови одразу перевірте строк оскарження.",
    sourceName: "SEM: рішення від 19 серпня 2026 року",
    sourceUrl: "https://www.sem.admin.ch/de/newnsb/hFEfxUQEMQFg",
  },
  {
    date: "2026-08-19",
    label: "РІШЕННЯ",
    title: "Статус S продовжено до 4 березня 2028 року",
    summary:
      "Федеральна рада вирішила не скасовувати статус S до цієї дати, якщо ситуація в Україні докорінно не зміниться. Програма інтеграції S триває до того самого дня.",
    action: "Продовжуйте посвідчення S окремо: не раніше ніж за три місяці й не пізніше ніж за 14 днів до кінця його строку.",
    sourceName: "SEM: рішення від 19 серпня 2026 року",
    sourceUrl: "https://www.sem.admin.ch/de/newnsb/hFEfxUQEMQFg",
  },
  {
    date: "2026-08-12",
    label: "КОНСУЛЬТАЦІЯ",
    title: "Кантони мають самі визначати допомогу для людей із прив’язаним дозволом B",
    summary:
      "Федеральна рада запропонувала цю зміну з 1 березня 2027 року. Консультація завершилася 15 жовтня 2026 року. Остаточного тексту на сайті SEM ми не знайшли.",
    action: "Якщо отримуєте допомогу й наближаєтеся до п’яти років, спитайте соціальну службу, що вирішив ваш кантон.",
    sourceName: "SEM: повідомлення від 12 серпня 2026 року",
    sourceUrl: "https://www.sem.admin.ch/de/newnsb/QWYJ3bhrafYP",
  },
  {
    date: "2025-12-01",
    label: "ЧИННЕ ПРАВИЛО",
    title: "Для роботи потрібне повідомлення, а не дозвіл",
    summary:
      "Роботодавець повідомляє кантон про початок, зміну та завершення роботи. Самозайняті роблять це самі.",
    action: "Перед першим робочим днем переконайтеся, що повідомлення подано, і попросіть копію.",
    sourceName: "SEM: повідомлення замість дозволу",
    sourceUrl: "https://www.sem.admin.ch/de/newnsb/O1q31tESAJVk",
  },
  {
    date: "2025-11-01",
    label: "ЧИННЕ ПРАВИЛО",
    title: "Для нових заяв враховується останній регіон проживання в Україні",
    summary:
      "Повернення до семи західних областей загалом вважають можливим. Правило стосується також заяв, поданих раніше, якщо на 1 листопада 2025 року рішення ще не було. Кожну справу розглядають окремо.",
    action: "Підготуйте документи, які підтверджують останнє місце проживання.",
    sourceName: "SEM: практика щодо областей, 2 квітня 2026 року",
    sourceUrl: "https://www.sem.admin.ch/de/newnsb/iF8gzpGDk8peD0o7eRBDz",
  },
] as const;

export const metadata: Metadata = {
  title: "Статус S у Швейцарії: оновлення правил 2026–2028",
  description:
    "Статус S діє до 4 березня 2028 року. Хронологія змін для українців у Швейцарії: що вже чинне, що лише обговорюється та що робити далі.",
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
    dateModified: REVISED,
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
          <p className={kit.kicker}>СТАТУС S · ОНОВЛЕННЯ</p>
          <DisplayTitle as="h1" size="page" title={["Статус S: що змінилося", "і що діє зараз"]} />
          <p className={`${kit.sub} ${styles.lead}`}>
            Статус S діє щонайменше до 4 березня 2028 року. Для заяв, поданих із 20 серпня 2026 року, діє нова умова про військові обов’язки. Нижче — зміни за датами, першоджерела й що робити.
          </p>
          <div className={styles.chips}>
            <span className={styles.chipLime}>Оновлено 26 грудня 2026</span>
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
          <Link href="/uk/blog/dozvil-b-pislya-5-rokiv-status-s" className={`${kit.tile} ${styles.linkTile}`}>
            <span className={kit.tileTop}>
              <span className={styles.linkLabel}>ДОЗВІЛ B</span>
              <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>
            </span>
            <h2 className={styles.linkTitle}>Дозвіл B після п’яти років зі статусом S</h2>
          </Link>
          <Link href="/uk/blog/status-s-pislya-bereznya-2027" className={`${kit.tile} ${styles.linkTile}`}>
            <span className={kit.tileTop}>
              <span className={styles.linkLabel}>ПІСЛЯ БЕРЕЗНЯ 2027</span>
              <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>
            </span>
            <h2 className={styles.linkTitle}>Що вирішила Швейцарія і що ще розглядають</h2>
          </Link>
        </section>

        <p className={styles.disclaimer}>
          Sweezy — практичний путівник, не державний орган і не персональна юридична консультація. Для рішення у вашій справі перевіряйте відповідальний кантон та SEM.
        </p>
      </article>
    </main>
  );
}
