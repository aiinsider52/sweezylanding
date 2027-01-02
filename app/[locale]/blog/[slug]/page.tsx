import { CommunityInvite } from "../../../components/CommunityInvite";
import type { Metadata } from "next";
import { ENTITY_IDS } from "../../../../lib/entities";
import Image from "next/image";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { buildCanonicalAlternates, BASE_URL } from "../../../../lib/alternates";
import {
  getAllBlogParams,
  getPostsByLocale,
  getPostBySlug,
  isLocale,
  type PostFrontmatter,
} from "../../../../lib/blog";
import type { Locale } from "../../../../lib/i18n";
import Link from "next/link";
import { Breadcrumb } from "../../../components/Breadcrumb";
import { JsonLd } from "../../../components/seo/JsonLd";
import { SweezyCompanion } from "../../../components/SweezyCompanion";
import { AppCta, remarkAppNote } from "../../../components/AppCta";
import { StarterKitBanner } from "../../../components/StarterKitBanner";
import { LeadMagnetBanner } from "../../../components/LeadMagnetBanner";
import { getPostImage, getPostImageAlt, getPostImageMetadata, getPostSocialImage, selectRelatedPosts, getPostArtwork, getPostDisplayTitle } from "../../../../lib/editorial";
import { getUkrainianAuthorityRoute } from "../../../../data/authority-routes";
import { DisplayTitle, SectionHead, kit } from "../../../components/kit/Kit";
import { PostCard } from "../../../components/blog/PostCard";
import blog from "../../../components/blog/blog.module.css";
import styles from "../../editorial.module.css";

function formatDate(locale: Locale, value: string) {
  return new Date(value).toLocaleDateString(
    locale === "uk" ? "uk-UA" : locale === "de" ? "de-DE" : "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );
}

const COPY: Record<Locale, { home: string; blog: string }> = {
  en: { home: "Home", blog: "Blog" },
  uk: { home: "Головна", blog: "Блог" },
  de: { home: "Startseite", blog: "Blog" },
};

const ARTICLE_COPY: Record<
  Locale,
  {
    updated: string;
    editorial: string;
    editorialLink: string;
    related: string;
    read: string;
    answer: string;
    appliesTo: string;
    jurisdiction: string;
    sources: string;
    changes: string;
  }
> = {
  en: {
    updated: "Last reviewed",
    editorial: "How Sweezy researches and reviews guidance",
    editorialLink: "Editorial standards",
    related: "Continue reading",
    read: "Read guide",
    answer: "Short answer",
    appliesTo: "Applies to",
    jurisdiction: "Jurisdiction",
    sources: "Official sources",
    changes: "What changed",
  },
  uk: {
    updated: "Остання перевірка",
    editorial: "Як Sweezy досліджує та перевіряє рекомендації",
    editorialLink: "Редакційні стандарти",
    related: "Читайте далі",
    read: "Відкрити гід",
    answer: "Коротка відповідь",
    appliesTo: "Для кого",
    jurisdiction: "Юрисдикція",
    sources: "Офіційні джерела",
    changes: "Що змінилося",
  },
  de: {
    updated: "Zuletzt geprüft",
    editorial: "Wie Sweezy Inhalte recherchiert und prüft",
    editorialLink: "Redaktionelle Standards",
    related: "Weiterlesen",
    read: "Ratgeber öffnen",
    answer: "Kurzantwort",
    appliesTo: "Gilt für",
    jurisdiction: "Zuständigkeit",
    sources: "Offizielle Quellen",
    changes: "Änderungsverlauf",
  },
};

const LANGUAGE_CODE_MAP: Record<Locale, string> = {
  en: "en",
  uk: "uk",
  de: "de",
};

export async function generateStaticParams() {
  return getAllBlogParams();
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};

  const post = await getPostBySlug(params.locale, params.slug);
  if (!post) return {};
  const pathWithoutLocale = `/blog/${params.slug}`;
  const canonicalUrl = `${BASE_URL}/${params.locale}/blog/${params.slug}`;
  const ogImageUrl = `${BASE_URL}${getPostSocialImage(params.locale, post.slug)}`;
  const imageAlt = getPostImageAlt(params.locale, post.frontmatter.title, post.slug);

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    keywords: post.frontmatter.keywords,
    authors: [{ name: post.frontmatter.author, url: `${BASE_URL}/${params.locale}/authors/sweezy-team` }],
    alternates: buildCanonicalAlternates(params.locale, pathWithoutLocale),
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: "article",
      publishedTime: post.frontmatter.publishedAt,
      modifiedTime: post.frontmatter.updatedAt ?? post.frontmatter.publishedAt,
      authors: [post.frontmatter.author],
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: imageAlt }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const post = await getPostBySlug(params.locale, params.slug);
  if (!post) notFound();

  const allPosts = await getPostsByLocale(params.locale);
  const relatedPosts = selectRelatedPosts(post, allPosts);

  const topic = getPostArtwork(post.slug, params.locale).key;

  const { content } = await compileMDX<PostFrontmatter>({
    source: post.content,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkAppNote],
      },
    },
    components: {
      AppNote: () => <AppCta locale={post.locale} topic={topic} placement="blog-inline" />,
      a: (props) => (
        <a
          {...props}
          target={props.href?.startsWith("http") ? "_blank" : undefined}
          rel={props.href?.startsWith("http") ? "noreferrer noopener" : undefined}
        />
      ),
      table: (props) => (
        <div className={styles.tableWrap}>
          <table {...props} />
        </div>
      ),
    },
  });

  const locale = params.locale;
  const articleCopy = ARTICLE_COPY[locale];
  const authorityRoute = getUkrainianAuthorityRoute(locale, post.slug);
  const canonicalUrl = `${BASE_URL}/${locale}/blog/${params.slug}`;
  const cover = getPostImageMetadata(locale, post.slug);
  const coverUrl = `${BASE_URL}${cover.src}`;
  const breadcrumbItems = [
    { name: COPY[locale].home, url: `/${locale}` },
    { name: COPY[locale].blog, url: `/${locale}/blog` },
    { name: post.frontmatter.title, url: canonicalUrl },
  ];
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    image: {
      "@type": "ImageObject",
      url: coverUrl,
      contentUrl: coverUrl,
      name: post.frontmatter.title,
      caption: getPostImageAlt(locale, post.frontmatter.title, post.slug),
      width: cover.width,
      height: cover.height,
      representativeOfPage: true,
      creditText: "Sweezy editorial",
    },
    datePublished: post.frontmatter.publishedAt,
    dateModified: post.frontmatter.updatedAt ?? post.frontmatter.publishedAt,
    author: {
      "@type": "Organization",
      "@id": ENTITY_IDS.editorial,
      name: post.frontmatter.author,
      url: `${BASE_URL}/${locale}/authors/sweezy-team`,
    },
    publisher: {
      "@type": "Organization",
      "@id": ENTITY_IDS.organization,
      name: "Sweezy",
      url: "https://www.sweezy.world",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/brand/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    inLanguage: LANGUAGE_CODE_MAP[locale],
    isPartOf: { "@id": ENTITY_IDS.website },
    ...(post.frontmatter.summaryAnswer ? { abstract: post.frontmatter.summaryAnswer } : {}),
    isAccessibleForFree: true,
    url: canonicalUrl,
    ...(post.frontmatter.officialSources?.length
      ? { citation: post.frontmatter.officialSources.map((source) => source.url) }
      : {}),
    ...(post.frontmatter.jurisdiction
      ? { about: { "@type": "Thing", name: post.frontmatter.jurisdiction } }
      : {}),
    ...(post.frontmatter.reviewer
      ? {
          reviewedBy: {
            "@type": "Person",
            name: post.frontmatter.reviewer,
          },
        }
      : {}),
  };
  const authorityRouteJsonLd = authorityRoute
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Шлях українця у Швейцарії",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: authorityRoute.length,
        itemListElement: authorityRoute.map((step, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: step.title,
          url: `${BASE_URL}${step.href}`,
        })),
      }
    : null;
  const isBusiness = /biznes|samozaynyatist|einzelfirma|gmbh/.test(post.slug);
  const reviewedAt = post.frontmatter.reviewedAt ?? post.frontmatter.updatedAt ?? post.frontmatter.publishedAt;
  const hasEvidence = Boolean(post.frontmatter.officialSources?.length || post.frontmatter.changeLog?.length);

  return (
    <main lang={locale} className={styles.page}>
      <JsonLd data={[articleJsonLd, { "@context": "https://schema.org", "@type": "WebPage", url: canonicalUrl, inLanguage: locale, primaryImageOfPage: articleJsonLd.image }]} />
      {authorityRouteJsonLd ? <JsonLd data={authorityRouteJsonLd} /> : null}
      <article>
        <Breadcrumb items={breadcrumbItems} />
        <header className={styles.head} data-photo="true">
          <div className={styles.headCopy}>
            <p className={kit.kicker}>{post.frontmatter.category ?? "Sweezy field note"}</p>
            <DisplayTitle as="h1" size="page" title={getPostDisplayTitle(post.frontmatter.title)} className={styles.headTitle} />
            <p className={kit.sub}>{post.frontmatter.description}</p>
            <p className={styles.metaChips}>
              <time dateTime={post.frontmatter.publishedAt}>
                {formatDate(locale, post.frontmatter.publishedAt)}
              </time>
              <span>
                {post.readingTimeMinutes}{" "}
                {locale === "uk" ? "хв читання" : locale === "de" ? "Min. Lesezeit" : "min read"}
              </span>
            </p>
            <dl className={styles.byline}>
              <div>
                <dt>By</dt>
                <dd>
                  <Link href={`/${locale}/authors/sweezy-team`}>{post.frontmatter.author}</Link>
                </dd>
              </div>
              <div>
                <dt>{articleCopy.updated}</dt>
                <dd>{formatDate(locale, post.frontmatter.updatedAt ?? post.frontmatter.publishedAt)}</dd>
              </div>
            </dl>
          </div>
          <div className={styles.headPhoto}>
            <Image
              src={getPostImage(locale, post.slug)}
              alt={getPostImageAlt(locale, post.frontmatter.title, post.slug)}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 46vw"
            />
          </div>
        </header>

        {post.frontmatter.summaryAnswer ? (
          <section className={styles.answer} data-single={hasEvidence ? undefined : "true"} aria-labelledby="article-short-answer">
            <div className={styles.answerMain}>
              <p className={kit.kicker}>{articleCopy.answer}</p>
              <h2 id="article-short-answer">{post.frontmatter.summaryAnswer}</h2>
              <dl className={styles.facts}>
                {post.frontmatter.appliesTo ? (
                  <div>
                    <dt>{articleCopy.appliesTo}</dt>
                    <dd>{post.frontmatter.appliesTo}</dd>
                  </div>
                ) : null}
                {post.frontmatter.jurisdiction ? (
                  <div>
                    <dt>{articleCopy.jurisdiction}</dt>
                    <dd>{post.frontmatter.jurisdiction}</dd>
                  </div>
                ) : null}
                <div>
                  <dt>{articleCopy.updated}</dt>
                  <dd>
                    <time dateTime={reviewedAt}>{formatDate(locale, reviewedAt)}</time>
                  </dd>
                </div>
              </dl>
            </div>

            {hasEvidence ? (
              <div className={styles.answerSide}>
                {post.frontmatter.officialSources?.length ? (
                  <div>
                    <p className={kit.kicker}>{articleCopy.sources}</p>
                    <ol className={styles.sourceList}>
                      {post.frontmatter.officialSources.map((source) => (
                        <li key={source.url}>
                          <a href={source.url} target="_blank" rel="noreferrer noopener">
                            {source.name} <span aria-hidden>↗</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}

                {post.frontmatter.changeLog?.length ? (
                  <div className={styles.changeLog}>
                    <p className={kit.kicker}>{articleCopy.changes}</p>
                    <ol>
                      {post.frontmatter.changeLog.map((entry) => (
                        <li key={`${entry.date}-${entry.note}`}>
                          <time dateTime={entry.date}>{formatDate(locale, entry.date)}</time>
                          <p>{entry.note}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}

        {authorityRoute ? (
          <nav className={styles.route} aria-labelledby="ukrainian-authority-route-title">
            <div className={styles.routeHead}>
              <div>
                <p className={styles.routeKicker}>Sweezy · перевірений маршрут</p>
                <DisplayTitle title="Від статусу до життя у Швейцарії" id="ukrainian-authority-route-title" className={styles.routeTitle} />
              </div>
              <p>Оберіть свій наступний крок: документи, реєстрація, робота, страхування або підтримка спільноти.</p>
            </div>
            <ol className={styles.routeSteps}>
              {authorityRoute.map((step, index) => {
                const current = step.href === `/${locale}/blog/${post.slug}`;
                return (
                  <li key={step.key} data-current={current || undefined}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div><strong>{step.title}</strong><p>{step.description}</p></div>
                    {current ? <em>Ви тут</em> : <Link href={step.href}>Відкрити <span aria-hidden>↗</span></Link>}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        <div className={styles.layout}>
          <aside className={styles.rail}>
            <div className={styles.railCard}>
              <div className={styles.railItem}>
                <span className={styles.label}>{COPY[locale].blog}</span>
                <strong>{post.frontmatter.category ?? "Relocation guide"}</strong>
              </div>
              <div className={styles.railItem}>
                <span className={styles.label}>{articleCopy.updated}</span>
                <strong>{formatDate(locale, post.frontmatter.updatedAt ?? post.frontmatter.publishedAt)}</strong>
              </div>
              <div className={styles.railItem}>
                <span className={styles.label}>{articleCopy.editorial}</span>
                <Link href={`/${locale}/editorial`}><strong>{articleCopy.editorialLink} →</strong></Link>
              </div>
              <Link href={`/${locale}/blog`} className={styles.railBack}>← {COPY[locale].blog}</Link>
            </div>
          </aside>

          <div className={styles.prose}>{content}</div>

          <div className={styles.side}>
            <AppCta locale={locale} topic={topic} placement="blog-side" variant="side" />
          </div>
        </div>

        {isBusiness ? (
          <div className={styles.block}><LeadMagnetBanner locale={locale} asset="business-ch" placement="business-article" /></div>
        ) : (
          <div className={styles.bleed}><StarterKitBanner locale={locale} /></div>
        )}

        <div className={styles.block}>
          <CommunityInvite locale={locale} placement="blog-community" context={isBusiness ? "business" : /posluhy|avtoservis/.test(post.slug) ? "services" : "general"} />
        </div>

        {relatedPosts.length > 0 ? (
          <section className={styles.section} aria-labelledby="related-articles-title">
            <SectionHead kicker="Next route" title={articleCopy.related} id="related-articles-title" />
            <ul className={`${blog.grid} ${blog.trio}`}>
              {relatedPosts.map((relatedPost, index) => (
                <li key={relatedPost.slug}>
                  <PostCard
                    as="h3"
                    cta={articleCopy.read}
                    sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    post={{
                      href: `/${locale}/blog/${relatedPost.slug}`,
                      image: getPostImage(locale, relatedPost.slug),
                      alt: getPostImageAlt(locale, relatedPost.frontmatter.title, relatedPost.slug),
                      title: getPostDisplayTitle(relatedPost.frontmatter.title),
                      badge: String(index + 1).padStart(2, "0"),
                    }}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className={styles.section} aria-labelledby="find-canton-title">
          <div className={styles.cta}>
            <div className={styles.ctaCopy}>
              <p className={kit.kicker}>26 cantons · local detail</p>
              <DisplayTitle
                id="find-canton-title"
                title={
                  locale === "uk"
                    ? "Знайдіть свій кантон."
                    : locale === "de"
                      ? "Finden Sie Ihren Kanton."
                      : "Find your canton."
                }
              />
              <div className={kit.actions}>
                <Link href={`/${locale}/guides`} className={kit.btnDark}>{locale === "uk" ? "Гіди" : "Guides"} →</Link>
              </div>
            </div>
            <SweezyCompanion locale={locale} pose="article-reader" className={styles.ctaCompanion} />
          </div>
        </section>
      </article>
    </main>
  );
}
