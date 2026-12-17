import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import type { Locale } from "../../../lib/i18n";
import { landingCopy } from "../../../lib/landing-copy";
import { APP_STORE_URL } from "../../../lib/links";
import { APPLICATION_IDENTITY } from "../../../lib/entities";
import { JsonLd } from "../seo/JsonLd";
import { destinationImage, travelDestinations } from "../../../data/travel-destinations";
import { SEO_CLUSTERS } from "../../../data/seo-clusters";
import { AnimatedProof } from "./AnimatedProof";
import { CinematicJourney } from "./CinematicJourney";
import { LandingFaq } from "./LandingFaq";
import { MotionReveal } from "./MotionReveal";
import { CommunityBanner } from "./CommunityBanner";
import { AppScreens } from "./AppScreens";
import { SweezyCompanion, type CompanionPose } from "../SweezyCompanion";
import styles from "./home.module.css";
import { DownloadLink } from "../DownloadLink";
import { downloadCoverAlt } from "../../../data/downloads";
import { travelKitCopy } from "../../../data/travel-kit";
import { ServicesSpotlight } from "../services/ServicesSpotlight";
import { CountryCards } from "../CountryCards";
import { dachCopy } from "../../../data/dach";
import { SWEEZY_COMPANION } from "../../../data/companion";

const PLACES_COPY: Record<Locale, { eyebrow: string; title: string; body: string; open: string; all: string }> = {
  en: { eyebrow: "THE SWEEZY SELECTION", title: "Four places to start exploring.", body: "Rhine Falls, Rigi, Lake Oeschinen and Lavaux: four Swiss favourites with practical guides to transport, seasons and planning your visit.", open: "Plan your visit", all: "Explore all places" },
  uk: { eyebrow: "ВИБІР SWEEZY", title: "Чотири місця для першої поїздки.", body: "Рейнський водоспад, Рігі, озеро Ешинен та Лаво: відомі місця Швейцарії з гідами про дорогу, сезон і підготовку до поїздки.", open: "Спланувати поїздку", all: "Усі красиві місця" },
  de: { eyebrow: "DIE SWEEZY-AUSWAHL", title: "Vier Orte für Ihre nächste Reise.", body: "Rheinfall, Rigi, Oeschinensee und Lavaux: bekannte Schweizer Ausflugsziele mit praktischen Guides zu Anreise, Saison und Planung.", open: "Ausflug planen", all: "Alle Orte entdecken" },
};

const FEATURED_PLACE_SLUGS = ["rhine-falls", "mount-rigi", "oeschinen-lake", "lavaux-vineyards"];
const FEATURED_PLACES = FEATURED_PLACE_SLUGS.flatMap((slug) => {
  const place = travelDestinations.find((candidate) => candidate.slug === slug);
  return place ? [place] : [];
});

const COMPANION_COPY = {
  uk: { label: "ВАШ ПРОВІДНИК SWEEZY", title: "Почніть з одного зрозумілого кроку.", guides: "Відкрити покрокові гіди" },
  en: { label: "YOUR SWEEZY GUIDE", title: "Start with one clear next step.", guides: "Explore step-by-step guides" },
  de: { label: "DEIN SWEEZY-BEGLEITER", title: "Beginne mit einem klaren nächsten Schritt.", guides: "Schritt-für-Schritt-Guides öffnen" },
} satisfies Record<Locale, Record<string, string>>;

export function LandingPage({ locale, extraSections }: { locale: Locale; extraSections?: ReactNode }) {
  const copy = landingCopy[locale];
  const companionCopy = COMPANION_COPY[locale];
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
        // Ratings and quotes come from the App Store, so they stay visible only (Google review-snippet policy).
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

  const kit = travelKitCopy[locale];
  const STEP_POSES: CompanionPose[] = ["home-welcome", "home-route", "home-done"];

  return (
    <div lang={locale} className={styles.page}>
      <JsonLd data={softwareSchema} />
      <main>
        <CinematicJourney locale={locale} hero={copy.hero} />

        <section className={styles.section} id="dach-countries" aria-labelledby="dach-title">
          <div className={styles.head}>
            <div><p className={styles.eyebrow}>Sweezy · CH · DE · AT</p><h2 id="dach-title" className={styles.title}>{dachCopy[locale].countries}</h2></div>
          </div>
          <CountryCards locale={locale} />
        </section>

        {extraSections}

        <section id="product" className={styles.section} aria-labelledby="product-title">
          <MotionReveal className={styles.head}>
            <div>
              <p className={styles.eyebrow}>{copy.product.eyebrow}</p>
              <h2 id="product-title" className={styles.title}>{copy.product.title}</h2>
              <p className={styles.lead}>{copy.product.body}</p>
            </div>
          </MotionReveal>
          <AppScreens locale={locale} />
        </section>

        <AnimatedProof items={copy.proof} />

        <section className={styles.section} aria-labelledby="knowledge-title">
          <div className={styles.head}>
            <div>
              <p className={styles.eyebrow}>{locale === "uk" ? "Перевірені тематичні гіди" : locale === "de" ? "Geprüfte Themenguides" : "Verified knowledge hubs"}</p>
              <h2 id="knowledge-title" className={styles.title}>{locale === "uk" ? "Від питання — до чіткої відповіді." : locale === "de" ? "Von der Frage zur klaren Antwort." : "From question to clear answer."}</h2>
            </div>
            <Link href={`/${locale}/guides`} className={styles.more}>{companionCopy.guides} →</Link>
          </div>
          <ul className={styles.topics}>
            {SEO_CLUSTERS[locale].map((cluster, index) => (
              <li key={cluster.key}>
                <Link href={cluster.href}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{cluster.title}</strong>
                  <i aria-hidden="true">↗</i>
                  <p>{cluster.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="places-title">
          <div className={styles.head}>
            <div>
              <p className={styles.eyebrow}>{PLACES_COPY[locale].eyebrow}</p>
              <h2 id="places-title" className={styles.title}>{PLACES_COPY[locale].title}</h2>
              <p className={styles.lead}>{PLACES_COPY[locale].body}</p>
            </div>
            <Link href={`/${locale}/places`} className={styles.more}>{PLACES_COPY[locale].all} →</Link>
          </div>
          <div className={styles.places}>
            {FEATURED_PLACES.map((place) => (
              <Link key={place.slug} href={`/${locale}/places/${place.slug}`} className={styles.place}>
                <span className={styles.placePhoto}><Image src={destinationImage(place)} alt={place.alt[locale][0]} fill sizes="(max-width: 640px) 72vw, (max-width: 1024px) 46vw, 300px" /></span>
                <span><small>{place.region[locale]}</small><strong>{place.title[locale]}</strong></span>
              </Link>
            ))}
          </div>
          <div className={`${styles.banner} ${styles.bannerSoft}`} id="swiss-travel-kit" style={{ marginTop: "clamp(18px, 2.4vw, 28px)" }}>
            <div>
              <p className={styles.eyebrow}>{kit.badge}</p>
              <h3 className={styles.bannerTitle}>{kit.title}</h3>
              <p className={styles.bannerBody}>{kit.intro}</p>
              <div className={styles.actions}>
                <DownloadLink asset="travel-kit" locale={locale} placement="travel-kit-banner" className={styles.btnDark}>{kit.download} ↓</DownloadLink>
                <Link href={`/${locale}/swiss-bucket-list`} className={styles.btnGhost}>{kit.open} ↗</Link>
              </div>
              <ul className={styles.notes}><li>{kit.free}</li><li>{kit.pages}</li><li>{kit.noSignup}</li></ul>
            </div>
            <Link href={`/${locale}/swiss-bucket-list`} aria-label={kit.open}>
              <Image className={styles.kitCover} src={`/downloads/sweezy-travel-kit-cover-${locale}.webp`} alt={downloadCoverAlt("travel-kit", locale)} width={714} height={1010} sizes="150px" />
            </Link>
          </div>
        </section>

        <section id="method" className={styles.section} aria-labelledby="method-title">
          <div className={styles.head}>
            <div><p className={styles.eyebrow}>{copy.method.eyebrow}</p><h2 id="method-title" className={styles.title}>{copy.method.title}</h2></div>
          </div>
          <ol className={styles.steps}>
            {copy.method.steps.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <SweezyCompanion locale={locale} pose={STEP_POSES[index]} className={styles.stepArt} sizes="72px" />
                <div>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="stories" className={styles.section} aria-labelledby="stories-title">
          <div className={styles.head}>
            <div><p className={styles.eyebrow}>{copy.stories.eyebrow}</p><h2 id="stories-title" className={styles.title}>{copy.stories.title}</h2></div>
            <a href={APP_STORE_URL} target="_blank" rel="noreferrer noopener" className={styles.rating} aria-label="Sweezy App Store rating: 4.2 out of 5 from 5 ratings">
              <span aria-hidden>★★★★★</span><strong>4.2 / 5</strong><em>App Store ↗</em>
            </a>
          </div>
          <div className={styles.grid3}>
            {copy.stories.items.map((story) => (
              <figure key={story.name} className={styles.quote}>
                <blockquote>{story.quote}</blockquote>
                <figcaption><b aria-hidden>{story.name.replace(/[_\d]/g, "").slice(0, 1).toUpperCase()}</b><span><strong>{story.name}</strong>{story.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <CommunityBanner locale={locale} />

        {locale === "uk" ? <ServicesSpotlight /> : null}

        <section id="partners" className={styles.section} aria-labelledby="partner-title">
          <div className={styles.banner}>
            <div>
              <p className={styles.eyebrow}>{copy.partner.eyebrow}</p>
              <h2 id="partner-title" className={styles.bannerTitle}>{copy.partner.title}</h2>
              <p className={styles.bannerBody}>{copy.partner.body}</p>
            </div>
            <div className={styles.actions} style={{ marginTop: 0 }}>
              <Link href={`/${locale}/partners`} className={styles.btnDark}>{copy.partner.primary} →</Link>
            </div>
          </div>
        </section>

        <section id="faq" className={styles.section} aria-labelledby="faq-title">
          <div className={styles.faq}>
            <div>
              <p className={styles.eyebrow}>{copy.faq.eyebrow}</p>
              <h2 id="faq-title" className={styles.title}>{copy.faq.title}</h2>
              <aside className={styles.faqAside}>
                <SweezyCompanion locale={locale} pose="home-help" className={styles.stepArt} sizes="72px" />
                <div>
                  <p>{SWEEZY_COMPANION.introduction[locale]} {companionCopy.title}</p>
                  <Link href={`/${locale}/guides`}>{companionCopy.guides} ↗</Link>
                </div>
              </aside>
            </div>
            <LandingFaq items={copy.faq.items} />
          </div>
        </section>
      </main>
    </div>
  );
}
