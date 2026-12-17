import { imageObject } from "../../../lib/image-schema";
import { CommunityInvite } from "../../components/CommunityInvite";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Info } from "@phosphor-icons/react/dist/ssr";
import { isLocale } from "../../../lib/blog";
import { buildLocaleAlternates, BASE_URL } from "../../../lib/alternates";
import { downloadCoverAlt, DOWNLOAD_IDS, DOWNLOADS } from "../../../data/downloads";
import { COUNTRIES, countryData, dachCopy, countryPath } from "../../../data/dach";
import { DownloadLink } from "../../components/DownloadLink";
import { JsonLd } from "../../components/seo/JsonLd";
import { kit, PageHead, SectionHead } from "../../components/kit/Kit";
import styles from "../countries/dach.module.css";

export function generateStaticParams() { return ["uk", "en", "de"].map(locale => ({ locale })); }
export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const locale = params.locale;
  return { title: `${dachCopy[locale].resources}: DACH | Sweezy`, description: dachCopy[locale].intro, alternates: buildLocaleAlternates(locale, "/resources") };
}
export default function Resources({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale, c = dachCopy[locale];
  return <main className={styles.main} lang={locale}><div className={styles.shell}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: c.resources, url: `${BASE_URL}/${locale}/resources`, inLanguage: locale, image: DOWNLOAD_IDS.map(id => imageObject(`/downloads/sweezy-${id}-cover-${locale}.webp`, downloadCoverAlt(id, locale), locale)) }} />
    <div className={styles.headWrap}>
      <PageHead kicker="SWEEZY / RESOURCES" title={c.resources} sub={`${c.free}. ${c.intro}`}
        actions={<nav className={styles.toc} aria-label={c.countries}>{COUNTRIES.map(country => <a key={country} href={`#${country}`}><b aria-hidden="true">{countryData[country].code}</b>{countryData[country].name[locale]}</a>)}</nav>} />
    </div>
    {COUNTRIES.map(country => {
      const ids = DOWNLOAD_IDS.filter(id => DOWNLOADS[id].country === country);
      return <section className={styles.section} id={country} key={country} aria-labelledby={`${country}-title`}>
        <SectionHead id={`${country}-title`} kicker={`${countryData[country].code} · ${ids.length} PDF`} title={countryData[country].name[locale]} more={{ href: countryPath(locale, country), label: `${c.open}: ${countryData[country].name[locale]}` }} />
        <ul className={styles.resourceGrid}>{ids.map(id => <li key={id}><article className={styles.resource}>
          <div className={styles.resourceCover}><Image src={`/downloads/sweezy-${id}-cover-${locale}.webp`} alt={downloadCoverAlt(id, locale)} width={714} height={1010} sizes="(max-width: 700px) 88px, 150px" /></div>
          <div className={styles.resourceCopy}><p className={styles.resourceKicker}>{countryData[country].code} / PDF</p><h3>{DOWNLOADS[id].title[locale]}</h3><p>{DOWNLOADS[id].description[locale]}</p><DownloadLink locale={locale} asset={id} placement="resources" className={`${kit.btnDark} ${styles.resourceButton}`}>{c.download} ↓</DownloadLink></div>
        </article></li>)}</ul>
        <p className={styles.note}><Info size={18} weight="bold" aria-hidden="true" />{c.scope}</p>
      </section>;
    })}
    <div className={styles.section}><CommunityInvite locale={locale} placement="resources-community" /></div>
  </div></main>;
}
