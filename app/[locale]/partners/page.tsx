import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "../../../lib/blog";
import { BASE_URL, buildLocaleAlternates } from "../../../lib/alternates";
import { DEFAULT_OG_IMAGE } from "../../../lib/social";
import { PARTNER_EMAIL, PARTNER_FORMATS, partnerCopy, partnerEmailHref } from "../../../data/partners";
import { CheckCircle, EnvelopeSimple, IdentificationCard, Info, Megaphone, Storefront } from "@phosphor-icons/react/dist/ssr";
import { JsonLd } from "../../components/seo/JsonLd";
import { ArrowUpRight, DisplayTitle, PageHead, SectionHead, kit, type TitleParts } from "../../components/kit/Kit";
import styles from "./partners.module.css";

const FORMAT_ICONS = { listing: Storefront, profile: IdentificationCard, promotion: Megaphone } as const;

/** "Your business. The people who need it." → first sentence, then the rest on the lime marker. */
function sentenceTitle(title: string): TitleParts {
  const at = title.indexOf(". ");
  return at > 0 ? [title.slice(0, at + 1), title.slice(at + 2)] : title;
}

export function generateStaticParams() { return ["uk", "en", "de"].map(locale => ({ locale })); }

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const c = partnerCopy[params.locale];
  const title = `${c.title} | Sweezy`;
  return {
    title, description: c.description, alternates: buildLocaleAlternates(params.locale, "/partners"),
    openGraph: { title, description: c.description, url: `${BASE_URL}/${params.locale}/partners`, type: "website", images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description: c.description, images: [DEFAULT_OG_IMAGE] },
  };
}

export default function Partners({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale, c = partnerCopy[locale];
  return <main lang={locale} className={`${kit.page} ${styles.main}`}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: c.title, description: c.description, url: `${BASE_URL}/${locale}/partners`, inLanguage: locale }} />
    <nav className={styles.breadcrumb} aria-label={c.home}><Link href={`/${locale}`}>{c.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{c.eyebrow}</span></nav>
    <PageHead
      kicker={c.eyebrow}
      title={sentenceTitle(c.title)}
      sub={c.intro}
      actions={<>
        <a href="#contact" className={kit.btnDark}>{c.cta}<ArrowUpRight /></a>
        <Link href="/uk/services" className={kit.btnSoft}>{c.browse} <span aria-hidden="true">→</span></Link>
      </>}
    />
    <p className={kit.note}><Info size={18} weight="bold" aria-hidden="true" className={styles.noteIcon} />{c.scope}</p>

    <section className={kit.section} aria-labelledby="formats-title">
      <SectionHead id="formats-title" title={c.formatsTitle} />
      <ul className={`${kit.grid3} ${styles.formats}`}>
        {c.formats.map((format, index) => {
          const key = PARTNER_FORMATS[index], Icon = FORMAT_ICONS[key];
          return <li key={key}><article className={`${kit.tile} ${styles.format}`} data-tone={index === 0 ? "dark" : "soft"}>
            <div className={kit.tileTop}>
              <span className={kit.tileIcon} aria-hidden="true"><Icon size={22} weight="bold" /></span>
              <p className={styles.label}>{format.label}</p>
            </div>
            <h3 className={kit.tileTitle}>{format.title}</h3>
            <p className={kit.tileText}>{format.body}</p>
            <a href={partnerEmailHref(locale, key)} data-partner-contact={key} data-placement="partner-formats" className={styles.formatAction}>{format.action}<ArrowUpRight /></a>
          </article></li>;
        })}
      </ul>
    </section>

    <section className={kit.section} aria-labelledby="process-title">
      <SectionHead id="process-title" title={c.processTitle} />
      <ol className={`${kit.grid3} ${styles.steps}`}>
        {c.steps.map((step, index) => <li key={step.title} className={kit.tile}>
          <span className={kit.tileTop}><span className={styles.number}>0{index + 1}</span></span>
          <h3 className={kit.tileTitle}>{step.title}</h3>
          <p className={kit.tileText}>{step.body}</p>
        </li>)}
      </ol>
    </section>

    <section className={`${kit.section}`} aria-labelledby="principles-title">
      <div className={styles.principles}>
        <DisplayTitle id="principles-title" title={c.principlesTitle} className={styles.principlesTitle} />
        <ul>{c.principles.map(item => <li key={item}><CheckCircle size={22} weight="fill" aria-hidden="true" /><span>{item}</span></li>)}</ul>
      </div>
    </section>

    <section className={kit.section} aria-labelledby="faq-title">
      <div className={kit.faq}>
        <DisplayTitle id="faq-title" title={c.faqTitle} />
        <div className={kit.faqList}>{c.faq.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
      </div>
    </section>

    <section id="contact" className={`${kit.section} ${styles.contactSection}`} aria-labelledby="contact-title">
      <div className={styles.contact}>
        <div>
          <p className={kit.kicker}>SWEEZY / LET’S TALK</p>
          <DisplayTitle id="contact-title" title={c.contactTitle} />
          <p className={styles.contactBody}>{c.contactBody}</p>
        </div>
        <div className={styles.contactAside}>
          <span className={styles.mailIcon} aria-hidden="true"><EnvelopeSimple size={28} weight="bold" /></span>
          <a href={partnerEmailHref(locale)} data-partner-contact="general" data-placement="partner-contact" className={kit.btnDark}>{c.cta}<ArrowUpRight /></a>
          <p className={styles.emailNote}>{c.emailNote}</p>
          <p className={styles.emailNote}>{c.fallback} <a href={`mailto:${PARTNER_EMAIL}`} data-partner-contact="general" data-placement="partner-fallback" className={styles.textLink}>{PARTNER_EMAIL}</a></p>
        </div>
      </div>
    </section>
  </main>;
}
