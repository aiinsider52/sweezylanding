import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "../../../lib/i18n";
import { landingCopy } from "../../../lib/landing-copy";
import { APP_STORE_URL } from "../../../lib/links";
import { APPLICATION_IDENTITY } from "../../../lib/entities";
import { COUNTRIES, countryData, countryPath, dachCopy } from "../../../data/dach";
import { JsonLd } from "../seo/JsonLd";
import { CinematicJourney } from "./CinematicJourney";
import { LandingFaq } from "./LandingFaq";
import { GalleryStrip } from "./GalleryStrip";
import { HomeTopics } from "./HomeTopics";
import styles from "./home.module.css";

type Title = [string, string];

const COPY: Record<Locale, {
  app: { kicker: string; title: Title; sub: string; cta: string; note: string };
  countries: { kicker: string; title: Title };
  faq: { title: Title };
  end: { kicker: string; title: Title; sub: string; cta: string; rating: string };
  screens: string[];
  arrows: [string, string];
}> = {
  uk: {
    app: { kicker: "Застосунок Sweezy · iPhone", title: ["Усе для життя", "в одному застосунку"], sub: "План кроків, листи німецькою, карта, свята й події — українською.", cta: "Завантажити в App Store", note: "Безкоштовно · українською, англійською та німецькою" },
    countries: { kicker: "Швейцарія · Німеччина · Австрія", title: ["Оберіть", "свою країну"] },
    faq: { title: ["Коротко", "про головне"] },
    end: { kicker: "Безкоштовно в App Store", title: ["Твій шлях", "у новій країні"], sub: "Покроковий план життя українською: документи, робота, житло.", cta: "Завантажити Sweezy", rating: "4,2 ★ в App Store" },
    arrows: ["Попередні екрани", "Наступні екрани"],
    screens: ["Твій шлях у новій країні", "Лист німецькою за 2 хвилини", "Німецькі слова одним тапом", "План на будь-яку ситуацію", "Усе важливе на одній карті", "Сервіси й події українською", "Свята твого кантону", "Вихідні без планування"],
  },
  en: {
    app: { kicker: "Sweezy app · iPhone", title: ["Everything for life here", "in one app"], sub: "Step-by-step plans, German letters, the map, holidays and events.", cta: "Download on the App Store", note: "Free · Ukrainian, English and German" },
    countries: { kicker: "Switzerland · Germany · Austria", title: ["Choose", "your country"] },
    faq: { title: ["Short answers", "to big questions"] },
    end: { kicker: "Free on the App Store", title: ["Your path", "in a new country"], sub: "A step-by-step plan for your new life: documents, work, housing.", cta: "Get Sweezy", rating: "4.2 ★ on the App Store" },
    arrows: ["Previous screens", "Next screens"],
    screens: ["Your path in a new country", "A German letter in 2 minutes", "German terms in one tap", "A plan for any situation", "Everything on one map", "Services and events nearby", "Holidays in your canton", "Weekends without the planning"],
  },
  de: {
    app: { kicker: "Sweezy App · iPhone", title: ["Alles fürs Leben hier", "in einer App"], sub: "Schritt-für-Schritt-Pläne, Briefe auf Deutsch, Karte, Feiertage und Events.", cta: "Im App Store laden", note: "Kostenlos · Ukrainisch, Englisch und Deutsch" },
    countries: { kicker: "Schweiz · Deutschland · Österreich", title: ["Wähle", "dein Land"] },
    faq: { title: ["Kurze Antworten", "auf große Fragen"] },
    end: { kicker: "Kostenlos im App Store", title: ["Dein Weg", "im neuen Land"], sub: "Ein Schritt-für-Schritt-Plan für dein neues Leben: Dokumente, Arbeit, Wohnen.", cta: "Sweezy laden", rating: "4,2 ★ im App Store" },
    arrows: ["Vorherige Screens", "Nächste Screens"],
    screens: ["Dein Weg im neuen Land", "Ein Brief auf Deutsch in 2 Minuten", "Fachbegriffe mit einem Tipp", "Ein Plan für jede Situation", "Alles auf einer Karte", "Services und Events in der Nähe", "Feiertage deines Kantons", "Wochenenden ohne Planung"],
  },
};

const SCREEN_FILES = ["01-home", "02-letters", "03-words", "04-situations", "05-map", "06-market", "07-holidays", "08-trip"];

export function Chevron({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Arrow() {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function DisplayTitle({ id, title, as: Tag = "h2" }: { id?: string; title: Title; as?: "h2" | "h3" }) {
  return <Tag id={id} className={styles.display}>{title[0]}{" "}<br /><span className={styles.mark}>{title[1]}</span></Tag>;
}

export function LandingPage({ locale, extraSections }: { locale: Locale; extraSections?: ReactNode }) {
  const copy = landingCopy[locale];
  const c = COPY[locale];
  const softwareSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        ...APPLICATION_IDENTITY,
        name: "Sweezy",
        operatingSystem: "iOS",
        applicationCategory: "LifestyleApplication",
        description: copy.hero.body,
        url: `https://www.sweezy.world/${locale}`,
        downloadUrl: APP_STORE_URL,
        inLanguage: ["en", "uk", "de"],
        // Ratings come from the App Store, so they stay visible only (Google review-snippet policy).
        offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" },
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <div lang={locale} className={styles.page}>
      <JsonLd data={softwareSchema} />
      <main>
        <CinematicJourney locale={locale} hero={copy.hero} />

        <section id="product" className={styles.section} aria-labelledby="product-title">
          <div className={styles.head}>
            <div>
              <p className={styles.kicker}>{c.app.kicker}</p>
              <DisplayTitle id="product-title" title={c.app.title} />
              <p className={styles.sub}>{c.app.sub}</p>
            </div>
          </div>
          <GalleryStrip labels={c.arrows}>
            {SCREEN_FILES.map((file, index) => (
              <li key={file}>
                <Image src={`/site/screens/${file}.webp`} alt={`Sweezy: ${c.screens[index]}`} fill sizes="(max-width: 640px) 62vw, 262px" />
              </li>
            ))}
          </GalleryStrip>
          <div className={styles.galleryFoot}>
            <a className={styles.btnDark} href={APP_STORE_URL} target="_blank" rel="noreferrer noopener" data-cta="app-store-screens">{c.app.cta}<Arrow /></a>
            <span className={styles.note}>{c.app.note}</span>
          </div>
        </section>

        <section id="dach-countries" className={styles.section} aria-labelledby="dach-title">
          <div className={styles.head}>
            <div>
              <p className={styles.kicker}>{c.countries.kicker}</p>
              <DisplayTitle id="dach-title" title={c.countries.title} />
            </div>
          </div>
          <div className={styles.countries}>
            {COUNTRIES.map((country) => {
              const item = countryData[country];
              return (
                <Link key={country} href={countryPath(locale, country)} className={styles.country}>
                  <span className={styles.countryPhoto}>
                    <Image src={item.image} alt={item.alt[locale]} fill sizes="(max-width: 900px) 76vw, 400px" />
                    <span className={styles.countryCode}>{item.code}</span>
                  </span>
                  <span className={styles.countryName}><strong>{item.name[locale]}</strong><span>{dachCopy[locale].open} →</span></span>
                </Link>
              );
            })}
          </div>
        </section>

        <HomeTopics locale={locale} />

        {extraSections}

        <section id="faq" className={styles.section} aria-labelledby="faq-title">
          <div className={styles.faq}>
            <div>
              <p className={styles.kicker}>{copy.faq.eyebrow}</p>
              <DisplayTitle id="faq-title" title={c.faq.title} />
            </div>
            <LandingFaq items={copy.faq.items} />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="end-title">
          <div className={styles.cta}>
            <div className={styles.ctaCopy}>
              <p className={styles.kicker}>{c.end.kicker}</p>
              <DisplayTitle id="end-title" title={c.end.title} />
              <p className={styles.sub}>{c.end.sub}</p>
              <div className={styles.ctaActions}>
                <a className={styles.btnDark} href={APP_STORE_URL} target="_blank" rel="noreferrer noopener" data-cta="app-store-end">{c.end.cta}<Arrow /></a>
                <span className={styles.note}>{c.end.rating}</span>
              </div>
            </div>
            <div className={styles.phone}>
              <Image src="/site/screens/app-home.webp" alt={`Sweezy: ${c.screens[0]}`} fill sizes="270px" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
