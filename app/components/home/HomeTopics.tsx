import Link from "next/link";
import type { Locale } from "../../../lib/i18n";
import { Chevron, DisplayTitle } from "./LandingPage";
import styles from "./home.module.css";

/** `lang` marks a target page written in another language than the home page. */
type Topic = { tag: string; title: string; note: string; href: string; lang?: "en" };

const COPY: Record<Locale, { kicker: string; title: [string, string]; about: string; topics: Topic[] }> = {
  en: {
    kicker: "What is Sweezy",
    title: ["Guides for", "life in Switzerland"],
    about: "Sweezy is a free iPhone app and a website with guides for newcomers in Switzerland. It explains registration, permits, taxes, insurance and work, canton by canton, and also covers Germany and Austria. The Sweezy community is on Telegram and Facebook.",
    topics: [
      { tag: "ZH", title: "Moving to Zurich", note: "Registration, offices and first steps in the canton", href: "/en/guides/zurich" },
      { tag: "ZH", title: "Zurich registration", note: "Appointment and documents checklist for new residents", href: "/en/guides/zurich/registration" },
      { tag: "AHV", title: "13th AHV pension payment 2026", note: "What the extra Swiss pension payment means for you", href: "/en/blog/swiss-ahv-pension-13th-payment-2026" },
      { tag: "CHF", title: "Swiss tax return 2026", note: "Who has to file, deadlines and deductions", href: "/en/blog/swiss-tax-return-2026" },
      { tag: "FR", title: "Fribourg migration office (SPoMi)", note: "Permits and registration in the canton of Fribourg", href: "/en/guides/fribourg" },
      { tag: "AR", title: "Herisau migration office, Appenzell Ausserrhoden", note: "Permits and registration in the canton", href: "/en/guides/appenzell-ausserrhoden" },
      { tag: "AT", title: "Meldezettel: address registration in Austria", note: "How to register your address after moving in", href: "/en/countries/austria/registration" },
      { tag: "SKI", title: "Cheap skiing in Switzerland", note: "Day tickets from CHF 30, rental and first lessons", href: "/en/blog/cheap-skiing-switzerland" },
      { tag: "CHF", title: "Cost of living in Switzerland", note: "Rent, insurance and everyday costs", href: "/en/blog/cost-of-living-switzerland" },
      { tag: "CH", title: "Places to visit in Switzerland", note: "Lakes, mountains and towns for a day out", href: "/en/places" },
      { tag: "26", title: "Guides to all 26 cantons", note: "Find the guide for the canton you live in", href: "/en/guides" },
      { tag: "TG", title: "Sweezy community", note: "Sweezy on Telegram and our Facebook group", href: "/en/community" },
    ],
  },
  uk: {
    kicker: "Що таке Sweezy",
    title: ["Гайди для життя", "у Швейцарії"],
    about: "Sweezy — безкоштовний застосунок для iPhone і сайт із гайдами для новоприбулих у Швейцарії. Пояснюємо статус S, реєстрацію, страхування, роботу та власну справу з урахуванням кантону; є також гайди про Німеччину й Австрію. Спільнота Sweezy — у Telegram і Facebook.",
    topics: [
      { tag: "S", title: "Статус S у Швейцарії: повний гід", note: "Права, документи, робота та страхування", href: "/uk/blog/status-s-shveytcariya-povnyy-gid" },
      { tag: "S", title: "Як продовжити статус S", note: "Покроковий чекліст документів", href: "/uk/blog/yak-prodovzhyty-status-s-dokumenty" },
      { tag: "B", title: "Дозвіл B після 5 років зі статусом S", note: "Хто отримає, що готувати й що зміниться", href: "/uk/blog/dozvil-b-pislya-5-rokiv-status-s" },
      { tag: "CHF", title: "Як відкрити бізнес у Швейцарії українцю", note: "З чого почати та куди звертатися", href: "/uk/blog/biznes-u-shveytcariyi-dlya-ukrayintsiv" },
      { tag: "ZH", title: "Переїзд до Цюриха", note: "Реєстрація, установи та перші кроки в кантоні", href: "/uk/guides/zurich" },
      { tag: "FR", title: "Міграційна служба Фрібура (SPoMi)", note: "Дозволи та реєстрація в кантоні Фрібур", href: "/uk/guides/fribourg" },
      { tag: "AR", title: "Міграційна служба в Герізау, Аппенцелль-Ауссерроден", note: "Дозволи та реєстрація в кантоні", href: "/uk/guides/appenzell-ausserrhoden" },
      { tag: "AT", title: "Meldezettel: реєстрація адреси в Австрії", note: "Як зареєструвати адресу після заселення", href: "/uk/countries/austria/registration" },
      { tag: "01", title: "Січень 2027: що зробити й що змінилося", note: "Страховка, податки, виплати та строки", href: "/uk/blog/sichen-2027-shveytcariya" },
      { tag: "SKI", title: "Лижі у Швейцарії недорого", note: "Курорти від 30 франків, прокат і перше заняття", href: "/uk/blog/lyzhi-shveytcariya-deshevo" },
      { tag: "CH", title: "Куди поїхати у Швейцарії", note: "Озера, гори та міста для вихідного дня", href: "/uk/places" },
      { tag: "TG", title: "Спільнота Sweezy", note: "Sweezy у Telegram і група у Facebook", href: "/uk/community" },
    ],
  },
  de: {
    kicker: "Was ist Sweezy",
    title: ["Ratgeber fürs", "Leben in der Schweiz"],
    about: "Sweezy ist eine kostenlose iPhone-App und eine Website mit Ratgebern für Neuzugezogene in der Schweiz. Wir erklären Anmeldung, Bewilligung, Steuern, Krankenkasse und Arbeit nach Kanton, dazu gibt es Ratgeber für Deutschland und Österreich. Die Sweezy Community findest du auf Telegram und Facebook.",
    topics: [
      { tag: "AR", title: "Migrationsamt Herisau, Appenzell Ausserrhoden", note: "Bewilligung und Anmeldung im Kanton", href: "/de/guides/appenzell-ausserrhoden" },
      { tag: "FR", title: "Migrationsamt Freiburg / Fribourg (SPoMi)", note: "Bewilligung und Anmeldung im Kanton Freiburg", href: "/de/guides/fribourg" },
      { tag: "ZH", title: "Umzug nach Zürich", note: "Anmeldung, Ämter und erste Schritte im Kanton", href: "/de/guides/zurich" },
      { tag: "CH", title: "Anmeldung in der Schweiz", note: "Schritt für Schritt für Ausländerinnen und Ausländer", href: "/de/blog/anmeldung-schweiz-auslaender" },
      { tag: "AT", title: "Meldezettel: Wohnsitz in Österreich anmelden", note: "So geht die Anmeldung nach dem Einzug", href: "/de/countries/austria/registration" },
      { tag: "AHV", title: "13. AHV-Rente 2026", note: "Was die zusätzliche Rente bedeutet (Englisch)", href: "/en/blog/swiss-ahv-pension-13th-payment-2026", lang: "en" },
      { tag: "CHF", title: "Schweizer Steuererklärung 2026", note: "Wer sie einreichen muss, Fristen und Abzüge (Englisch)", href: "/en/blog/swiss-tax-return-2026", lang: "en" },
      { tag: "26", title: "Ratgeber für alle 26 Kantone", note: "Finde den Ratgeber für deinen Wohnkanton", href: "/de/guides" },
      { tag: "CH", title: "Ausflugsziele in der Schweiz", note: "Seen, Berge und Städte für einen freien Tag", href: "/de/places" },
      { tag: "TG", title: "Sweezy Community", note: "Sweezy auf Telegram und unsere Facebook-Gruppe", href: "/de/community" },
    ],
  },
};

/** Says in plain text what Sweezy is and links to the guides people look for most. */
export function HomeTopics({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <section id="guides" className={styles.section} aria-labelledby="topics-title">
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>{c.kicker}</p>
          <DisplayTitle id="topics-title" title={c.title} />
        </div>
        <p className={styles.sub}>{c.about}</p>
      </div>
      <ul className={styles.topics}>
        {c.topics.map((topic) => (
          <li key={topic.href}>
            <Link href={topic.href} hrefLang={topic.lang} className={styles.row}>
              <span className={styles.icon} aria-hidden="true">{topic.tag}</span>
              <span className={styles.rowText}><strong>{topic.title}</strong><small>{topic.note}</small></span>
              <Chevron className={styles.chevron} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
