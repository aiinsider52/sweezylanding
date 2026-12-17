import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ArrowUpRight, Chevron } from "../../../components/kit/Kit";
import { COUNTRIES, absoluteUrl, formatDateUk, plural } from "../../../../lib/site/config";
import { categoryLabel, getListedGuides, groupByCategory, sortByFreshness } from "../../../../lib/site/guides";
import { Breadcrumbs, JsonLd, PageHero, SectionHead, kit } from "../_components/ui";
import styles from "./index.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../lib/social";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Гайди українською: Швейцарія, Німеччина, Австрія",
  description:
    "Покрокові гайди українською про документи, житло, роботу, страхування та дітей у Швейцарії, Німеччині й Австрії. З офіційними джерелами.",
  alternates: { canonical: "/uk/guide", languages: { uk: "/uk/guide" } },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Гайди українською — Sweezy",
    description: "Документи, житло, робота, страхування та діти у Швейцарії, Німеччині й Австрії. З офіційними джерелами.",
    url: "/uk/guide",
  },
};

export default async function GuidesIndex() {
  const guides = await getListedGuides();
  const fresh = sortByFreshness(guides).filter((guide) => guide.verified_at).slice(0, 6);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Гайди українською",
          url: absoluteUrl("/uk/guide"),
          inLanguage: "uk",
          mainEntity: { "@type": "ItemList", numberOfItems: guides.length },
        }}
      />
      <div className="wrap">
        <div className={styles.top}>
          <Breadcrumbs items={[{ name: "Головна", href: "/uk" }, { name: "Гайди", href: "/uk/guide" }]} />
        </div>
        <PageHero
          kicker={`${guides.length} ${plural(guides.length, ["гайд", "гайди", "гайдів"])}`}
          title={["Гайди", "українською"]}
          lead="Документи, житло, робота, страхування, діти. Обери країну — і тему."
        />

        <div className={styles.countries}>
          {COUNTRIES.map((country) => {
            const own = guides.filter((guide) => guide.country_code === country.code);
            return (
              <section key={country.code} className={styles.country} aria-labelledby={`c-${country.code}`}>
                <h2 id={`c-${country.code}`} className={styles.countryTitle}>
                  <Link href={`#${country.slug}`}>
                    <span className={styles.code}>{country.code}</span> {country.name}
                  </Link>
                </h2>
                <ul role="list" className={styles.cats}>
                  {groupByCategory(own).map(([category, items]) => (
                    <li key={category}>
                      <Link href={`#${country.slug}-${category}`} className={styles.cat}>
                        <span>{categoryLabel(category)}</span>
                        <span className={styles.count}>{items.length}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`#${country.slug}`} className={styles.all}>
                  Усі {own.length} {plural(own.length, ["гайд", "гайди", "гайдів"])}
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </Link>
              </section>
            );
          })}
        </div>

        {fresh.length ? (
          <section className={styles.fresh} aria-labelledby="fresh-title">
            <SectionHead id="fresh-title" title="Нещодавно перевірені" />
            <ul role="list" className={styles.freshList}>
              {fresh.map((guide, index) => (
                <li key={guide.slug}>
                  <Link href={`/uk/guide/${guide.slug}`} className={`${kit.tile} ${styles.freshItem}`} data-tone={index === 0 ? "dark" : "soft"}>
                    <span className={kit.tileTop}>
                      <span className={`kicker ${styles.freshKicker}`}>
                        {categoryLabel(guide.category)} · {COUNTRIES.find((c) => c.code === guide.country_code)?.name}
                      </span>
                      <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>
                    </span>
                    <span className={styles.freshTitle}>{guide.title}</span>
                    <span className={styles.freshDate}>Перевірено {formatDateUk(guide.verified_at)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {COUNTRIES.map((country) => {
          const own = guides.filter((guide) => guide.country_code === country.code);
          if (!own.length) return null;
          return (
            <section key={country.code} id={country.slug} className={styles.listing} aria-labelledby={`list-${country.code}`}>
              <h2 id={`list-${country.code}`} className={styles.listingTitle}>
                <span className={styles.code}>{country.code}</span> {country.name}
                <span className={styles.listingCount}>{own.length} {plural(own.length, ["гайд", "гайди", "гайдів"])}</span>
              </h2>
              <div className={styles.groups}>
                {groupByCategory(own).map(([category, items]) => (
                  <div key={category} id={`${country.slug}-${category}`} className={styles.group}>
                    <h3 className={styles.groupTitle}>{categoryLabel(category)}</h3>
                    <ul role="list" className={styles.groupList}>
                      {items.map((guide) => (
                        <li key={guide.slug}>
                          <Link href={`/uk/guide/${guide.slug}`} className={styles.guideLink}>
                            <span>{guide.title}</span>
                            <Chevron />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
