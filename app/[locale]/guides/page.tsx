import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildLocaleAlternates, BASE_URL } from "../../../lib/alternates";
import { cantons } from "../../../data/cantons";
import { isLocale } from "../../../lib/blog";
import type { Locale } from "../../../lib/i18n";
import { getCantonImage, getCantonImageAlt } from "../../../lib/editorial";
import styles from "../editorial.module.css";
import { ArrowUpRight, DisplayTitle, PageHead, SectionHead, kit } from "../../components/kit/Kit";

import { DEFAULT_OG_IMAGE } from "../../../lib/social";

const COPY: Record<
  Locale,
  {
    title: string;
    description: string;
    backHome: string;
    breadcrumbHome: string;
    breadcrumbGuides: string;
    population: string;
    capital: string;
    languageRegion: string;
    openGuide: string;
    readBlog: string;
    readBlogDesc: string;
    eyebrow: string;
    allCantons: string;
    routes: string;
  }
> = {
  en: {
    title: "Swiss Canton Guides",
    description:
      "Explore practical expat guides for all 26 Swiss cantons, from registration and permits to local services and settling in.",
    backHome: "Back to homepage",
    breadcrumbHome: "Home",
    breadcrumbGuides: "Guides",
    population: "Population",
    capital: "Capital",
    languageRegion: "Language region",
    openGuide: "Open guide",
    readBlog: "Read Our Blog",
    readBlogDesc: "Get practical tips, insights, and step-by-step advice for expats in Switzerland.",
    eyebrow: "26 CANTONS · ONE CLEAR SYSTEM",
    allCantons: "Choose your canton",
    routes: "local routes",
  },
  uk: {
    title: "Гіди по кантонах Швейцарії",
    description:
      "Практичні гіди для всіх 26 кантонів Швейцарії: реєстрація, документи, місцеві сервіси та адаптація.",
    backHome: "Назад на головну",
    breadcrumbHome: "Головна",
    breadcrumbGuides: "Гіди",
    population: "Населення",
    capital: "Столиця",
    languageRegion: "Мовний регіон",
    openGuide: "Відкрити гід",
    readBlog: "Читайте наш блог",
    readBlogDesc: "Практичні поради та покрокові інструкції для життя у Швейцарії.",
    eyebrow: "26 КАНТОНІВ · ОДНА ЗРОЗУМІЛА СИСТЕМА",
    allCantons: "Оберіть свій кантон",
    routes: "локальних маршрутів",
  },
  de: {
    title: "Schweizer Kantons-Guides",
    description:
      "Praktische Expat-Guides fur alle 26 Kantone der Schweiz: Anmeldung, Dokumente, lokale Services und Alltag.",
    backHome: "Zur Startseite",
    breadcrumbHome: "Startseite",
    breadcrumbGuides: "Guides",
    population: "Bevölkerung",
    capital: "Hauptort",
    languageRegion: "Sprachregion",
    openGuide: "Guide öffnen",
    readBlog: "Lesen Sie unseren Blog",
    readBlogDesc: "Praktische Tipps und Schritt-fur-Schritt-Anleitungen fur Expats in der Schweiz.",
    eyebrow: "26 KANTONE · EIN KLARES SYSTEM",
    allCantons: "Kanton auswählen",
    routes: "lokale Routen",
  },
};

function getCantonName(locale: Locale, canton: (typeof cantons)[number]) {
  if (locale === "uk") return canton.nameUk;
  if (locale === "de") return canton.nameDe;
  return canton.name;
}

function getLanguageRegion(locale: Locale, canton: (typeof cantons)[number]) {
  if (locale === "uk") return canton.languageRegionUk;
  if (locale === "de") return canton.languageRegionDe;
  return canton.languageRegion;
}

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "uk" }, { locale: "de" }];
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};
  const copy = COPY[params.locale];
  const canonicalUrl = `${BASE_URL}/${params.locale}/guides`;

  return {
    title: copy.title,
    description: copy.description,
    alternates: buildLocaleAlternates(params.locale, "/guides"),
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonicalUrl,
      siteName: "Sweezy",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: copy.title,
        },
      ],
      locale: params.locale === "uk" ? "uk_UA" : params.locale === "de" ? "de_DE" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default function GuidesIndexPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const locale = params.locale;
  const copy = COPY[locale];
  const numberLocale = locale === "uk" ? "uk-UA" : locale === "de" ? "de-CH" : "en-US";
  const indexed = cantons.map((canton, index) => ({ canton, index, image: getCantonImage(canton.slug) }));
  const withPhoto = indexed.filter((item) => item.image);
  const withoutPhoto = indexed.filter((item) => !item.image);

  const facts = (canton: (typeof cantons)[number]) => (
    <span className={styles.cantonFacts}>
      <span>{copy.capital}: {canton.capital}</span>
      <span>{new Intl.NumberFormat(numberLocale).format(canton.population)}</span>
    </span>
  );

  return (
    <main lang={locale} className={styles.page}>
      <PageHead
        kicker={copy.eyebrow}
        title={copy.title}
        sub={copy.description}
        aside={
          <div className={styles.hubCount}>
            <strong>26</strong>
            <span>{copy.routes}</span>
          </div>
        }
      />

      <section className={styles.section} aria-labelledby="cantons-title">
        <SectionHead kicker="01 — 26" title={copy.allCantons} id="cantons-title" />

        <ul className={styles.cantonPhotos}>
          {withPhoto.map(({ canton, index, image }) => (
            <li key={canton.slug}>
              <Link href={`/${locale}/guides/${canton.slug}`} className={styles.cantonPhoto}>
                <Image
                  src={image as string}
                  alt={getCantonImageAlt(locale, getCantonName(locale, canton))}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
                <span className={styles.cantonTop}>
                  <span className={styles.cantonBadge}><b>{String(index + 1).padStart(2, "0")}</b>{getLanguageRegion(locale, canton)}</span>
                  <span className={styles.cantonArrow} aria-hidden="true"><ArrowUpRight /></span>
                </span>
                <div>
                  <h2>{getCantonName(locale, canton)}</h2>
                  {facts(canton)}
                  <span className={styles.cantonOpen}>{copy.openGuide} →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <ul className={styles.cantonTiles}>
          {withoutPhoto.map(({ canton, index }) => (
            <li key={canton.slug}>
              <Link href={`/${locale}/guides/${canton.slug}`} className={styles.cantonTile}>
                <span className={styles.cantonTop}>
                  <span className={styles.cantonBadge}><b>{String(index + 1).padStart(2, "0")}</b>{getLanguageRegion(locale, canton)}</span>
                  <span className={styles.cantonArrow} aria-hidden="true"><ArrowUpRight /></span>
                </span>
                <h2>{getCantonName(locale, canton)}</h2>
                {facts(canton)}
                <span className={styles.cantonOpen}>{copy.openGuide} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="read-blog-title">
        <div className={styles.hubCta}>
          <div>
            <p className={kit.kicker}>Sweezy editorial</p>
            <DisplayTitle title={copy.readBlog} id="read-blog-title" />
            <p className={kit.sub}>{copy.readBlogDesc}</p>
          </div>
          <Link href={`/${locale}/blog`} className={kit.btnDark}>{copy.readBlog} →</Link>
        </div>
      </section>
    </main>
  );
}
