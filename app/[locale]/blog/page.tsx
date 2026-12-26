import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildLocaleAlternates, BASE_URL } from "../../../lib/alternates";
import { getPostsByLocale, isLocale } from "../../../lib/blog";
import type { Locale } from "../../../lib/i18n";
import { getPostArtwork, getPostImage, getPostImageAlt, getPostDisplayTitle } from "../../../lib/editorial";
import { Breadcrumb } from "../../components/Breadcrumb";
import { BlogFeed, type FeedPost } from "../../components/blog/BlogFeed";
import { ArrowUpRight, DisplayTitle, PageHead, SectionHead, kit } from "../../components/kit/Kit";
import journal from "./journal.module.css";

const COPY: Record<
  Locale,
  {
    metaTitle: string;
    h1: string;
    description: string;
    empty: string;
    readMore: string;
    backHome: string;
    exploreGuides: string;
    exploreGuidesDesc: string;
    eyebrow: string;
    latest: string;
    articles: string;
  }
> = {
  en: {
    metaTitle: "Sweezy Blog: Switzerland Guides for Expats & Newcomers",
    h1: "Switzerland Guides for Expats & Newcomers",
    description: "Step-by-step guides on moving to Switzerland, residence permits, health insurance, banking, housing and more. Updated for 2026.",
    empty: "No posts published yet for this language.",
    readMore: "Read article",
    backHome: "Back to homepage",
    exploreGuides: "Explore Canton Guides",
    exploreGuidesDesc: "Looking for canton-specific information? Browse our detailed guides for all 26 Swiss cantons.",
    eyebrow: "FIELD NOTES · SWITZERLAND",
    latest: "Latest field note",
    articles: "Practical notes",
  },
  uk: {
    metaTitle: "Блог Sweezy: Гіди для українців у Швейцарії",
    h1: "Гіди для українців у Швейцарії",
    description: "Гіди для українців у Швейцарії: статус S, робота, власний бізнес, реєстрація, страхування та житло. Покрокові плани й офіційні джерела.",
    empty: "Для цієї мови ще немає опублікованих статей.",
    readMore: "Читати статтю",
    backHome: "Назад на головну",
    exploreGuides: "Гіди по кантонах",
    exploreGuidesDesc: "Шукаєте інформацію по конкретному кантону? Перегляньте наші детальні гіди для всіх 26 кантонів Швейцарії.",
    eyebrow: "ПОЛЬОВІ НОТАТКИ · ШВЕЙЦАРІЯ",
    latest: "Останній матеріал",
    articles: "Практичні матеріали",
  },
  de: {
    metaTitle: "Sweezy Blog: Ratgeber für Expats & Neuzugezogene in der Schweiz",
    h1: "Ratgeber für Expats & Neuzugezogene in der Schweiz",
    description: "Schritt-für-Schritt-Anleitungen für den Umzug in die Schweiz: Aufenthaltsbewilligung, Krankenversicherung, Wohnung finden und mehr. Aktuell 2026.",
    empty: "Für diese Sprache gibt es noch keine veröffentlichten Artikel.",
    readMore: "Artikel lesen",
    backHome: "Zur Startseite",
    exploreGuides: "Kantons-Guides entdecken",
    exploreGuidesDesc: "Suchen Sie kantonsspezifische Informationen? Durchstöbern Sie unsere detaillierten Guides für alle 26 Schweizer Kantone.",
    eyebrow: "FIELD NOTES · SCHWEIZ",
    latest: "Neuester Beitrag",
    articles: "Praktische Notizen",
  },
};

function formatDate(locale: Locale, value: string) {
  return new Date(value).toLocaleDateString(locale === "uk" ? "uk-UA" : locale === "de" ? "de-DE" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const UK_FEATURED = [
  {
    href: "/uk/blog/biznes-u-shveytcariyi-dlya-ukrayintsiv",
    eyebrow: "ВЛАСНА СПРАВА",
    title: "Бізнес у Швейцарії для українців",
    description: "З чого почати, як оформити самозайнятість, обрати форму та знайти бізнес-спільноту.",
  },
  {
    href: "/uk/status-s-updates",
    eyebrow: "LIVE TRACKER",
    title: "Оновлення статусу S",
    description: "Що вже діє, що лише обговорюється та які наступні кроки варто зробити.",
  },
  {
    href: "/uk/blog/status-s-shveytcariya-povnyy-gid",
    eyebrow: "ГОЛОВНИЙ ГІД",
    title: "Статус S у Швейцарії 2026–2028",
    description: "Чинні правила, права, документи, робота, страхування та виплати в одному місці.",
  },
  {
    href: "/uk/blog/status-s-pislya-bereznya-2027",
    eyebrow: "ОНОВЛЕНО 26.12.2026",
    title: "Статус S після березня 2027: що вирішено",
    description: "Захист продовжено до 4 березня 2028 року. Що зміниться з дозволом B і соціальною допомогою.",
  },
  {
    href: "/uk/blog/poshuk-roboty-shveytcariya-2026",
    eyebrow: "РОБОТА",
    title: "Як знайти роботу у Швейцарії",
    description: "Практичний план для українців: документи, резюме, вакансії та перші кроки.",
  },
  {
    href: "/uk/blog/pereizd-do-shveytcariyi-chekist",
    eyebrow: "ПЕРШІ 30 ДНІВ",
    title: "Переїзд до Швейцарії: чеклист",
    description: "Реєстрація, адреса, страхування, банк і справи, які не можна пропустити.",
  },
] as const;

const HERO_UI = {
  en: { code: "GUIDES / 04", panel: "Sweezy knowledge desk", count: "Published guides", focus: "Relocation & permits", current: "Reviewed guidance" },
  uk: { code: "ГІДИ / 04", panel: "База знань Sweezy", count: "Опубліковано", focus: "Статус S і переїзд", current: "Перевірені матеріали" },
  de: { code: "RATGEBER / 04", panel: "Sweezy Wissensbasis", count: "Veröffentlichte Guides", focus: "Umzug & Bewilligung", current: "Geprüfte Orientierung" },
} satisfies Record<Locale, { code: string; panel: string; count: string; focus: string; current: string }>;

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
  const canonicalUrl = `${BASE_URL}/${params.locale}/blog`;
  const socialImage = `${canonicalUrl}/opengraph-image`;

  return {
    title: copy.metaTitle,
    description: copy.description,
    alternates: buildLocaleAlternates(params.locale, "/blog"),
    openGraph: {
      title: copy.metaTitle,
      description: copy.description,
      url: canonicalUrl,
      siteName: "Sweezy",
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: copy.metaTitle,
        },
      ],
      locale: params.locale === "uk" ? "uk_UA" : params.locale === "de" ? "de_DE" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metaTitle,
      description: copy.description,
      images: [socialImage],
    },
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const locale = params.locale;
  const copy = COPY[locale];
  const heroUi = HERO_UI[locale];
  const posts = await getPostsByLocale(locale);
  const [leadPost, ...remainingPosts] = posts;
  const minutes = locale === "uk" ? "хв" : locale === "de" ? "Min." : "min";
  const feed: FeedPost[] = remainingPosts.map((post) => {
    const artwork = getPostArtwork(post.slug, locale);
    return {
      slug: post.slug,
      topic: artwork.key,
      href: `/${locale}/blog/${post.slug}`,
      image: getPostImage(locale, post.slug),
      alt: getPostImageAlt(locale, post.frontmatter.title, post.slug),
      badge: artwork.label,
      date: post.frontmatter.publishedAt,
      dateText: formatDate(locale, post.frontmatter.publishedAt),
      minutes: `${post.readingTimeMinutes} ${minutes}`,
      title: getPostDisplayTitle(post.frontmatter.title),
      description: post.frontmatter.description,
    };
  });

  return (
    <main lang={locale} className={kit.page}>
      <Breadcrumb items={[
        { name: locale === "uk" ? "Головна" : locale === "de" ? "Start" : "Home", url: `/${locale}` },
        { name: copy.eyebrow, url: `${BASE_URL}/${locale}/blog` },
      ]} />
      <PageHead
        kicker={copy.eyebrow}
        title={copy.h1}
        sub={copy.description}
        actions={
          <nav className={journal.countries} aria-label={locale === "uk" ? "Гіди за країнами" : locale === "de" ? "Ratgeber nach Land" : "Guides by country"}>
            <span>DACH /</span>
            <Link href={`/${locale}/countries/switzerland`}><b>CH</b>{locale === "uk" ? "Швейцарія" : locale === "de" ? "Schweiz" : "Switzerland"} <span aria-hidden>↗</span></Link>
            <Link href={`/${locale}/countries/germany`}><b>DE</b>{locale === "uk" ? "Німеччина" : locale === "de" ? "Deutschland" : "Germany"} <span aria-hidden>↗</span></Link>
            <Link href={`/${locale}/countries/austria`}><b>AT</b>{locale === "uk" ? "Австрія" : locale === "de" ? "Österreich" : "Austria"} <span aria-hidden>↗</span></Link>
          </nav>
        }
        aside={
          <a href="#latest" className={journal.stat}>
            <strong>{String(posts.length).padStart(2, "0")}</strong>
            <span>{heroUi.count}</span>
            <span className={journal.statLink}>{copy.latest} <span aria-hidden>↓</span></span>
          </a>
        }
      />

      {leadPost ? (
        <section className={kit.section} id="latest" aria-labelledby="latest-title">
          <SectionHead kicker="01" title={copy.latest} id="latest-title" />
          <Link href={`/${locale}/blog/${leadPost.slug}`} className={journal.featured}>
            <Image
              src={getPostImage(locale, leadPost.slug)}
              alt={getPostImageAlt(locale, leadPost.frontmatter.title, leadPost.slug)}
              fill
              priority
              sizes="100vw"
            />
            <span className={journal.featuredShade} aria-hidden="true" />
            <div className={journal.featuredCopy}>
              <p className={journal.featuredTags}>
                <span className={journal.glass}>{getPostArtwork(leadPost.slug, locale).label}</span>
                <time dateTime={leadPost.frontmatter.publishedAt}>
                  {formatDate(locale, leadPost.frontmatter.publishedAt)}
                </time>
                <span>{leadPost.readingTimeMinutes} {minutes}</span>
              </p>
              <h2>{getPostDisplayTitle(leadPost.frontmatter.title)}</h2>
              <p>{leadPost.frontmatter.description}</p>
              <span className={journal.featuredAction}>
                {copy.readMore} →
              </span>
            </div>
          </Link>
        </section>
      ) : (
        <p className={journal.empty}>{copy.empty}</p>
      )}

      {locale === "uk" ? (
        <section className={kit.section} aria-labelledby="ukrainian-start-title">
          <SectionHead kicker="Офіційні джерела · практичні кроки" title="Почніть звідси" id="ukrainian-start-title" />
          <ul className={`${kit.grid3} ${journal.startGrid}`}>
            {UK_FEATURED.map((item, index) => (
              <li key={item.href}>
                <Link href={item.href} className={kit.tile} data-tone={index === 0 ? "dark" : "soft"}>
                  <span className={kit.tileTop}>
                    <span className={`${kit.tileIndex} ${journal.idx}`}>{String(index + 1).padStart(2, "0")}</span>
                    <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>
                  </span>
                  <span className={journal.startKicker}>{item.eyebrow}</span>
                  <h3 className={kit.tileTitle}>{item.title}</h3>
                  <p className={kit.tileText}>{item.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {remainingPosts.length ? (
        <section className={kit.section} aria-labelledby="articles-title">
          <SectionHead kicker={`02 — ${String(posts.length).padStart(2, "0")}`} title={copy.articles} id="articles-title" />
          <BlogFeed
            posts={feed}
            readMore={copy.readMore}
            allLabel={locale === "uk" ? "Усі" : locale === "de" ? "Alle" : "All"}
            label={copy.articles}
          />
        </section>
      ) : null}

      <section className={kit.section} aria-labelledby="canton-guides-title">
        <div className={journal.cta}>
          <div>
            <p className={kit.kicker}>26 cantons · local detail</p>
            <DisplayTitle title={copy.exploreGuides} id="canton-guides-title" />
            <p className={kit.sub}>{copy.exploreGuidesDesc}</p>
          </div>
          <Link href={`/${locale}/guides`} className={kit.btnDark}>{copy.exploreGuides} →</Link>
        </div>
      </section>
    </main>
  );
}
