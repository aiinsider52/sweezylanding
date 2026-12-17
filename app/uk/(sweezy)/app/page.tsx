import type { Metadata } from "next";
import Image from "next/image";
import { APP_STORE_URL, SUPPORT_EMAIL, absoluteUrl } from "../../../../lib/site/config";
import { APP_SCREENS } from "../_components/app-screens";
import { AppStoreButton, Breadcrumbs, JsonLd, SectionHead } from "../_components/ui";
import styles from "./app.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../lib/social";

export const metadata: Metadata = {
  title: "Застосунок Sweezy для iPhone: план, карта, листи німецькою",
  description:
    "Sweezy — застосунок українською для життя у Швейцарії, Німеччині та Австрії: особистий план кроків, карта установ, листи німецькою з PDF, свята кантону чи землі.",
  alternates: { canonical: "/uk/app", languages: { uk: "/uk/app" } },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Застосунок Sweezy для iPhone",
    description: "План кроків, карта установ, листи німецькою з PDF і свята кантону чи землі. Українською.",
    url: "/uk/app",
  },
};

const FEATURES = [
  { title: "План кроків", text: "Покроковий план для твоєї країни: документи, робота, житло. Наступний крок завжди на головному екрані." },
  { title: "Лист німецькою", text: "Заповни поля — отримай готовий лист і PDF для установи, орендодавця чи роботодавця." },
  { title: "Німецькі слова", text: "Переклад і вимова термінів прямо в тексті гайду, з власним словником." },
  { title: "План на ситуацію", text: "Нова робота, переїзд, народження дитини, втрата роботи — кроки під твою країну." },
  { title: "Карта", text: "Установи, лікарі й українські місця поруч, з маршрутом." },
  { title: "Свята й вихідні", text: "Вихідні для кожного кантону Швейцарії та землі Німеччини й Австрії." },
];

const FAQ = [
  {
    q: "Для яких країн Sweezy?",
    a: "Для Швейцарії, Німеччини та Австрії. Гайди, свята й інструменти підлаштовуються під обрану країну та кантон чи землю.",
  },
  {
    q: "Чи безкоштовний Sweezy?",
    a: "Sweezy можна безкоштовно завантажити й користуватися базовими функціями, зокрема гайдами. Окремі функції, як-от AI-план поїздки, доступні в Sweezy Plus.",
  },
  {
    q: "На яких пристроях працює?",
    a: "Зараз Sweezy доступний для iPhone в App Store. Версії для Android поки немає.",
  },
  {
    q: "Звідки інформація в гайдах?",
    a: "Гайди спираються на офіційні джерела країн — посилання наведені на сторінці кожного гайду. Це довідкова інформація, а не юридична консультація.",
  },
  {
    q: "Як зв'язатися з командою?",
    a: `Напишіть на ${SUPPORT_EMAIL} — ми читаємо кожне повідомлення.`,
  },
];

export default function AppPage() {
  const appLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Sweezy",
    operatingSystem: "iOS",
    applicationCategory: "LifestyleApplication",
    inLanguage: "uk",
    url: absoluteUrl("/uk/app"),
    downloadUrl: APP_STORE_URL,
    installUrl: APP_STORE_URL,
    screenshot: APP_SCREENS.map((screen) => absoluteUrl(screen.src)),
    offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" },
    areaServed: ["CH", "DE", "AT"],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };

  return (
    <>
      <JsonLd data={appLd} />
      <JsonLd data={faqLd} />
      <div className={`wrap ${styles.top}`}>
        <Breadcrumbs items={[{ name: "Головна", href: "/uk" }, { name: "Застосунок", href: "/uk/app" }]} />
      </div>

      <header className={`wrap ${styles.hero}`}>
        <div className={styles.heroText}>
          <p className="kicker">iPhone · Швейцарія · Німеччина · Австрія</p>
          <h1 className={`display ${styles.title}`}>
            Sweezy —<br /> <span className="mark">твій план</span><br /> у новій країні
          </h1>
          <p className={styles.lead}>Гайди українською, карта, листи німецькою й свята твого кантону чи землі — в одному застосунку.</p>
          <AppStoreButton cta="app-hero" />
        </div>
      </header>

      <section className={styles.gallery} aria-label="Екрани застосунку">
        <div className={styles.rail}>
          {APP_SCREENS.map((screen, index) => (
            <figure key={screen.src} className={styles.shot}>
              <Image
                src={screen.src}
                alt={screen.alt}
                width={860}
                height={1864}
                sizes="(min-width: 1024px) 280px, 70vw"
                priority={index < 2}
              />
            </figure>
          ))}
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="features-title">
        <SectionHead title={<span id="features-title">Що вміє</span>} />
        <ul role="list" className={styles.features}>
          {FEATURES.map((feature, index) => (
            <li key={feature.title} className={styles.feature}>
              <span className={styles.featureNo}>{String(index + 1).padStart(2, "0")}</span>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureText}>{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="faq-title">
        <SectionHead title={<span id="faq-title">Питання</span>} />
        <div className={styles.faq}>
          {FAQ.map((item) => (
            <details key={item.q} className={styles.qa}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={`wrap ${styles.section}`}>
        <div className={styles.final}>
          <p className={`display ${styles.finalTitle}`}>Завантаж <span className="mark">Sweezy</span></p>
          <AppStoreButton variant="lime" cta="app-footer" />
        </div>
      </section>
    </>
  );
}
