import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info } from "@phosphor-icons/react/dist/ssr";
import { isLocale } from "../../../lib/blog";
import { BASE_URL, buildLocaleAlternates } from "../../../lib/alternates";
import { COUNTRIES, countryData, countryPath, dachCopy } from "../../../data/dach";
import { CountryCards } from "../../components/CountryCards";
import { JsonLd } from "../../components/seo/JsonLd";
import { kit, PageHead, splitTitle } from "../../components/kit/Kit";
import styles from "./dach.module.css";

/** "Three countries. Your next step." → the second sentence goes on the lime marker. */
function sentenceSplit(title: string): [string, string] {
  const cut = title.indexOf(". ");
  return cut > 0 ? [title.slice(0, cut + 1), title.slice(cut + 2)] : splitTitle(title);
}

export function generateStaticParams() { return ["uk", "en", "de"].map(locale => ({ locale })); }
export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const c = dachCopy[params.locale];
  return { title: `${c.title} DACH | Sweezy`, description: c.intro, alternates: buildLocaleAlternates(params.locale, "/countries"), openGraph: { title: `${c.title} | Sweezy`, description: c.intro, url: `${BASE_URL}/${params.locale}/countries` } };
}
export default function Countries({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale, c = dachCopy[locale];
  return <main className={styles.main} lang={locale}><div className={styles.shell}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: c.title, description: c.intro, url: `${BASE_URL}/${locale}/countries`, inLanguage: locale, mainEntity: { "@type": "ItemList", itemListElement: COUNTRIES.map((country, index) => ({ "@type": "ListItem", position: index + 1, name: countryData[country].name[locale], url: `${BASE_URL}${countryPath(locale, country)}` })) } }} />
    <div className={styles.headWrap}>
      <PageHead kicker={c.eyebrow} title={sentenceSplit(c.title)} sub={c.intro}
        actions={<><Link href={`/${locale}/resources`} className={kit.btnDark}>{c.resources} →</Link><Link href={`/${locale}/editorial`} className={kit.btnSoft}>{c.author} →</Link></>} />
    </div>
    <section aria-label={c.countries}><CountryCards locale={locale} /></section>
    <p className={styles.note}><Info size={18} weight="bold" aria-hidden="true" />{c.scope}</p>
  </div></main>;
}
