import { CommunityInvite } from "./CommunityInvite";
import Image from "next/image";
import Link from "next/link";
import { Check, Info, Lightning, UsersThree } from "@phosphor-icons/react/dist/ssr";
import type { Locale } from "../../lib/i18n";
import type { DownloadId } from "../../data/downloads";
import { countryData, countryPath, dachCopy, type Source } from "../../data/dach";
import { LeadMagnetBanner } from "./LeadMagnetBanner";
import { BusinessContactTable } from "./BusinessContactTable";
import { kit, Row, SectionHead } from "./kit/Kit";
import styles from "../[locale]/countries/dach.module.css";

type Section = { id: string; title: string; body: string; checklist?: string[] };
type Props = {
  locale: Locale;
  country: "germany" | "austria";
  kicker: string;
  title: string;
  description: string;
  summary: string;
  appliesTo?: string;
  reviewedAt: string;
  sections: Section[];
  faq: { q: string; a: string }[];
  sources: Source[];
  download: { asset: DownloadId; placement: string };
  next: { href: string; label: string }[];
  showBusinessContacts?: boolean;
};

const OPEN_FAQ_FROM_HASH = `(()=>{const open=()=>{const el=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(el&&el.tagName==="DETAILS")el.open=true};open();addEventListener("hashchange",open)})()`;

export function DachGuideArticle({ locale, country, kicker, title, description, summary, appliesTo, reviewedAt, sections, faq, sources, download, next, showBusinessContacts }: Props) {
  const c = dachCopy[locale], item = countryData[country];
  const contents = { uk: "У цьому гіді", en: "In this guide", de: "In diesem Ratgeber" }[locale];
  const date = new Date(`${reviewedAt}T12:00:00Z`).toLocaleDateString(locale === "uk" ? "uk-UA" : locale === "de" ? "de-DE" : "en-GB");
  return <article className={styles.article}>
    <header className={styles.guideHero}>
      <Image src={item.image} alt={item.alt[locale]} fill priority sizes="100vw" />
      <div className={styles.guideShade} aria-hidden="true" />
      <div className={styles.guideHeroCopy}>
        <p className={styles.heroChip}><b>{item.code}</b>{kicker}</p>
        <h1>{title}</h1>
        <p className={styles.heroLead}>{description}</p>
        <div className={styles.heroActions}>
          <Link className={styles.heroCountry} href={countryPath(locale, country)}><b>{item.code}</b>{item.name[locale]} ↗</Link>
          <p className={styles.heroMeta}><Link href={`/${locale}/authors/sweezy-team`}>{c.author} ↗</Link><span><Link href={`/${locale}/editorial`}>{c.reviewed}</Link>: <time dateTime={reviewedAt}>{date}</time></span></p>
        </div>
      </div>
    </header>

    <div className={styles.answers} data-single={!appliesTo || undefined}>
      <section className={styles.answerCard} aria-labelledby="short-answer"><span className={styles.answerIcon} aria-hidden="true"><Lightning size={22} weight="fill" /></span><h2 id="short-answer">{c.answer}</h2><p>{summary}</p></section>
      {appliesTo ? <section className={styles.answerCard} aria-labelledby="guide-audience"><span className={styles.answerIcon} aria-hidden="true"><UsersThree size={22} weight="bold" /></span><h2 id="guide-audience">{c.applies}</h2><p>{appliesTo}</p></section> : null}
    </div>

    <div className={styles.readingLayout}>
      <aside className={styles.readingRail}>
        <h2>{contents}</h2>
        <nav aria-label={contents}>{sections.map((section, index) => <a key={section.id} href={`#${section.id}`}><span aria-hidden="true">0{index + 1}</span>{section.title}</a>)}<a href="#guide-faq"><span aria-hidden="true">↳</span>{c.faq}</a><a href="#guide-sources"><span aria-hidden="true">↳</span>{c.sources}</a></nav>
        <Link className={styles.railBack} href={countryPath(locale, country)}>← {item.name[locale]}</Link>
      </aside>
      <div className={styles.readingBody}>
        {sections.map((section, index) => <section className={styles.step} key={section.id} id={section.id}>
          <div className={styles.stepHead}><span className={styles.stepIndex} aria-hidden="true">0{index + 1}</span><h2>{section.title}</h2></div>
          <div className={styles.stepContent} data-checklist={section.checklist?.length ? "true" : undefined}><p>{section.body}</p>{section.checklist?.length ? <ul className={styles.checklist}>{section.checklist.map(task => <li key={task}><span className={styles.checkIcon} aria-hidden="true"><Check size={13} weight="bold" /></span>{task}</li>)}</ul> : null}</div>
        </section>)}
        {showBusinessContacts ? <div className={styles.block}><BusinessContactTable locale={locale} country={country} /></div> : null}
        <div className={styles.block}><LeadMagnetBanner locale={locale} asset={download.asset} placement={download.placement} /></div>
        <section className={styles.block} id="guide-faq" aria-labelledby="guide-faq-title">
          <SectionHead id="guide-faq-title" kicker={`${item.name[locale]} · ${kicker}`} title={c.faq} />
          <div className={`${kit.faqList} ${styles.faqList}`}>{faq.map((question, index) => <details id={`faq-${index + 1}`} key={question.q} open={index === 0} suppressHydrationWarning><summary><h3>{question.q}</h3></summary><p>{question.a}</p></details>)}</div>
          {/* Links to #faq-N (JSON-LD question URLs) open the matching answer. */}
          <script dangerouslySetInnerHTML={{ __html: OPEN_FAQ_FROM_HASH }} />
        </section>
        <section className={styles.block} id="guide-sources" aria-labelledby="guide-sources-title">
          <SectionHead id="guide-sources-title" kicker={<>{c.reviewed}: <time dateTime={reviewedAt}>{date}</time></>} title={c.sources} />
          <ul className={`${kit.chips} ${styles.sourceChips}`}>{sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer noopener">{source.name}<span aria-hidden="true">↗</span></a></li>)}</ul>
          <p className={styles.note}><Info size={18} weight="bold" aria-hidden="true" />{c.scope}</p>
        </section>
        <div className={styles.block}><CommunityInvite locale={locale} placement="dach-guide-community" context={showBusinessContacts ? "business" : "general"} /></div>
        <section className={styles.block} aria-labelledby="guide-next-title">
          <SectionHead id="guide-next-title" title={c.next} />
          <ul className={kit.rows}>{next.map((link, index) => <li key={link.href}><Row href={link.href} icon={`0${index + 1}`} title={link.label} /></li>)}</ul>
        </section>
      </div>
    </div>
  </article>;
}
