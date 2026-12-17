import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Info } from "@phosphor-icons/react/dist/ssr";
import { isLocale } from "../../../lib/blog";
import { buildLocaleAlternates } from "../../../lib/alternates";
import { APP_STORE_URL } from "../../../lib/links";
import { firstWeek, kitSources } from "../../../data/first-week";
import { downloadCoverAlt } from "../../../data/downloads";
import { kit, DisplayTitle, PageHead, SectionHead } from "../../components/kit/Kit";
import { placeSplit } from "../../components/StarterKitBanner";
import { Checklist } from "./Checklist";
import styles from "../../components/StarterKit.module.css";
import { DownloadLink } from "../../components/DownloadLink";

export function generateStaticParams() { return ["uk", "en", "de"].map(locale => ({ locale })); }
export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const copy = firstWeek[params.locale];
  return { title: `${copy.title} | Sweezy`, description: copy.intro, alternates: buildLocaleAlternates(params.locale, "/starter-kit") };
}
export default function StarterKit({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const copy = firstWeek[locale];
  return <main className={styles.main} lang={locale}>
    <p className={styles.printBrand}>Sweezy / sweezy.world/{locale}/starter-kit</p>
    <div className={styles.headWrap}>
      <PageHead kicker={copy.badge} title={placeSplit(copy.title)} sub={copy.intro}
        actions={<DownloadLink asset="first-week" locale={locale} placement="starter-kit-page" className={styles.button}>{copy.download}<span aria-hidden>↓</span></DownloadLink>}
        aside={<div className={styles.coverCard}><div><Image src={`/downloads/sweezy-first-week-cover-${locale}.webp`} alt={downloadCoverAlt("first-week", locale)} width={714} height={1010} sizes="190px" priority /></div></div>} />
    </div>
    <p className={styles.note}><Info size={18} weight="bold" aria-hidden="true" />{copy.note}</p>
    <Checklist locale={locale} />
    <section className={styles.sources} aria-labelledby="kit-sources-title">
      <SectionHead id="kit-sources-title" title={copy.sources} />
      <ul className={kit.chips}>{kitSources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer noopener">{source.name} <span aria-hidden>↗</span></a></li>)}</ul>
      <p className={styles.sourcesDate}>Sweezy · 23.10.2026</p>
    </section>
    <section className={styles.end} aria-labelledby="kit-next-title"><DisplayTitle id="kit-next-title" title={copy.next} /><a href={APP_STORE_URL} className={styles.button} target="_blank" rel="noreferrer noopener">{copy.app}<span aria-hidden>↗</span></a></section>
  </main>;
}
