import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { ArrowUpRight, DisplayTitle } from "../../../../components/kit/Kit";
import {
  OFFICIAL_PORTALS,
  categoryLabel,
  getAllGuides,
  getGuideById,
  getGuideBySlug,
  getListedGuides,
  guideExcerpt,
  isUkrainianGuide,
  prepareGuideMarkdown,
  sourceHost,
  type Guide,
} from "../../../../../lib/site/guides";
import { findTerms } from "../../../../../lib/site/glossary";
import { rehypeGlossary } from "../../../../../lib/site/rehype-glossary";
import { APP_LINK_HOST, APP_STORE_ID, SITE_URL, absoluteUrl, formatDateUk, getCountry } from "../../../../../lib/site/config";
import { AppBand, Breadcrumbs, JsonLd, SectionHead, kit } from "../../_components/ui";
import { OpenInApp } from "../../_components/OpenInApp";
import styles from "./guide.module.css";

export const revalidate = 3600;
export const dynamicParams = true;

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  const guides = await getAllGuides();
  return guides.map((guide) => ({ slug: guide.slug }));
}

async function resolve(slugParam: string) {
  const slug = decodeURIComponent(slugParam);
  const guide = await getGuideBySlug(slug);
  if (guide) return guide;
  const byId = await getGuideById(slug);
  if (byId) permanentRedirect(`/uk/guide/${byId.slug}`);
  return null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const guide = await resolve(params.slug);
  if (!guide) return {};
  const country = getCountry(guide.country_code);
  const title = `${guide.title}${country ? ` — ${country.name}` : ""}`;
  const description = guideExcerpt(guide, 155);
  const path = `/uk/guide/${guide.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path, languages: { uk: path } },
    robots: isUkrainianGuide(guide) ? undefined : { index: false, follow: true },
    itunes: { appId: APP_STORE_ID, appArgument: `${APP_LINK_HOST}/guide/${guide.id}` },
    openGraph: { type: "article", title, description, url: path, locale: "uk_UA", modifiedTime: guide.verified_at ?? undefined },
    twitter: { card: "summary_large_image", title, description },
  };
}

function related(guide: Guide, all: Guide[]) {
  const sameCountry = all.filter((item) => item.country_code === guide.country_code && item.slug !== guide.slug);
  const sameCategory = sameCountry.filter((item) => item.category === guide.category);
  const rest = sameCountry.filter((item) => item.category !== guide.category);
  return [...sameCategory, ...rest].slice(0, 4);
}

export default async function GuidePage({ params }: Params) {
  const guide = await resolve(params.slug);
  if (!guide) notFound();

  const country = getCountry(guide.country_code)!;
  const markdown = prepareGuideMarkdown(guide.content);
  const terms = findTerms(`${guide.title}\n${guide.description ?? ""}\n${markdown}`, guide.country_code, 12);
  const { content } = await compileMDX({
    source: markdown,
    options: {
      parseFrontmatter: false,
      mdxOptions: { format: "md", remarkPlugins: [remarkGfm], rehypePlugins: [rehypeGlossary(terms)] },
    },
  });

  const listed = await getListedGuides(guide.country_code);
  const more = related(guide, listed);
  const verified = formatDateUk(guide.verified_at);
  const host = sourceHost(guide.source_url);
  const path = `/uk/guide/${guide.slug}`;
  const category = categoryLabel(guide.category);

  const crumbs = [
    { name: "Головна", href: "/uk" },
    { name: "Гайди", href: "/uk/guide" },
    { name: country.name, href: `/uk/guide#${country.slug}` },
    { name: guide.title, href: path },
  ];

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title.slice(0, 110),
    description: guideExcerpt(guide, 200),
    inLanguage: "uk",
    articleSection: category,
    about: { "@type": "Country", name: country.name },
    mainEntityOfPage: absoluteUrl(path),
    url: absoluteUrl(path),
    ...(guide.verified_at ? { dateModified: guide.verified_at } : {}),
    author: { "@type": "Organization", name: "Sweezy", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(guide.source_url ? { citation: guide.source_url } : {}),
  };

  return (
    <article className={styles.page}>
      <JsonLd data={articleLd} />
      <div className={`wrap ${styles.top}`}>
        <Breadcrumbs items={crumbs} />
      </div>

      <div className={`wrap ${styles.layout}`}>
        <div className={styles.main}>
          <header className={styles.head}>
            <p className="kicker">
              <Link href={`/uk/guide#${country.slug}-${guide.category}`} className={styles.kickerLink}>{category}</Link>
              <span aria-hidden="true"> · </span>
              {country.name}
            </p>
            <DisplayTitle title={guide.title} as="h1" size="page" className={styles.title} />
            {verified || host ? (
              <p className={styles.meta}>
                {verified ? <span>Перевірено {verified}</span> : null}
                {host && guide.source_url ? (
                  <a href={guide.source_url} className={styles.metaSource} rel="noopener" target="_blank">
                    <CheckCircle size={16} weight="fill" aria-hidden="true" />
                    {host}
                  </a>
                ) : null}
              </p>
            ) : null}
          </header>

          {guide.description ? (
            <section className={styles.summary} aria-label="Коротко">
              <p className={styles.summaryLabel}>Коротко</p>
              <p>{guide.description}</p>
            </section>
          ) : null}

          <div className={styles.prose}>{content}</div>

          <div className={styles.inlineCta}>
            <AppBand compact title="Цей гайд — у застосунку" text="Збережи кроки у свій план, відмічай виконане й отримуй нагадування про строки.">
              <OpenInApp deepLink={`sweezy://guide/${guide.id}`} />
            </AppBand>
          </div>
        </div>

        <aside className={styles.aside} aria-label="Додатково">
          {terms.length ? (
            <section className={styles.words} aria-labelledby="words-title">
              <h2 id="words-title" className={styles.asideTitle}>Німецькі слова</h2>
              <dl>
                {terms.map((term) => (
                  <div key={term.anchor} id={term.anchor} className={styles.word}>
                    <dt lang="de">{term.de}</dt>
                    <dd>{term.uk}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section className={styles.sources} aria-labelledby="sources-title">
            <h2 id="sources-title" className={styles.asideTitle}>Офіційні джерела</h2>
            <ul role="list">
              {guide.source_url ? (
                <li>
                  <a href={guide.source_url} rel="noopener" target="_blank">{guide.source_title ?? host}</a>
                  <span>{host}</span>
                </li>
              ) : guide.source_title ? (
                <li>
                  <span className={styles.sourceName}>{guide.source_title}</span>
                </li>
              ) : null}
              {OFFICIAL_PORTALS[guide.country_code].map((portal) => (
                <li key={portal.url}>
                  <a href={portal.url} rel="noopener" target="_blank">{portal.name}</a>
                  <span>{sourceHost(portal.url)}</span>
                </li>
              ))}
            </ul>
            <p className={styles.note}>Правила можуть відрізнятися за кантоном, землею чи громадою. Матеріал довідковий і не є юридичною консультацією.</p>
          </section>

          <div className={styles.asideCta}>
            <OpenInApp deepLink={`sweezy://guide/${guide.id}`} variant="dark" />
          </div>
        </aside>
      </div>

      {more.length ? (
        <section className={`wrap ${styles.more}`} aria-labelledby="more-title">
          <SectionHead id="more-title" title="Читайте також" href={`/uk/guide#${country.slug}`} linkLabel={`Усі гайди: ${country.name}`} />
          <ul role="list" className={styles.moreList}>
            {more.map((item, index) => (
              <li key={item.slug}>
                <Link href={`/uk/guide/${item.slug}`} className={`${kit.tile} ${styles.moreItem}`} data-tone={index === 0 ? "dark" : "soft"}>
                  <span className={kit.tileTop}>
                    <span className={`kicker ${styles.moreKicker}`}>{categoryLabel(item.category)}</span>
                    <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>
                  </span>
                  <span className={styles.moreItemTitle}>{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
