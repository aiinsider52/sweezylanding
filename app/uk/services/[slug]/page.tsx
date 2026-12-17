import { CommunityInvite } from "../../../components/CommunityInvite";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpenText, Globe, Info, MapTrifold, Phone } from "@phosphor-icons/react/dist/ssr";
import { BASE_URL, buildCanonicalAlternates } from "../../../../lib/alternates";
import { DEFAULT_OG_IMAGE } from "../../../../lib/social";
import { connectionLabels, ukrainianServices, getUkrainianService, servicePath, serviceDirections, serviceLocation, serviceSchema, SERVICE_COUNTRIES, SERVICE_COUNTRY_SLUGS } from "../../../../data/ukrainian-services";
import { Breadcrumb } from "../../../components/Breadcrumb";
import { JsonLd } from "../../../components/seo/JsonLd";
import { ArrowUpRight, DisplayTitle, kit, Row, SectionHead, splitTitle } from "../../../components/kit/Kit";
import styles from "../../../components/services/services.module.css";

export const dynamicParams = false;
export function generateStaticParams() { return ukrainianServices.map(({ slug }) => ({ slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getUkrainianService(params.slug);
  if (!service) return {};
  const title = `${service.name} — ${service.category}, ${service.city} | Sweezy`;
  return {
    title, description: service.summary,
    alternates: buildCanonicalAlternates("uk", `/services/${service.slug}`),
    openGraph: { title, description: service.summary, type: "website", url: `${BASE_URL}${servicePath(service)}`, images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description: service.summary, images: [DEFAULT_OG_IMAGE] },
  };
}

/** Business names: break after " —" when the name has one, otherwise split like other titles. */
function nameTitle(name: string): [string, string] {
  const dash = name.indexOf(" — ");
  return dash > 0 ? [name.slice(0, dash + 2), name.slice(dash + 3)] : splitTitle(name);
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getUkrainianService(params.slug);
  if (!service) notFound();
  const directions = serviceDirections(service);
  const checkedDate = service.checkedAt.split("-").reverse().join(".");
  const faq = [
    { q: "Де можна отримати послугу?", a: `${serviceLocation(service)}. ${service.locationNote}` },
    { q: "Чи можна спілкуватися українською?", a: service.ukrainianConnection },
    { q: "Як дізнатися вартість і доступний час?", a: "Зверніться через опубліковані контакти з описом свого запиту. Актуальну ціну, доступний час, обсяг послуги та умови зміни запису погодьте безпосередньо з виконавцем." },
  ];
  return <main lang="uk" className={styles.page}>
    <JsonLd data={serviceSchema(service)} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    <article className={kit.page}>
      <Breadcrumb items={[{ name: "Головна", url: "/uk" }, { name: "Українські послуги", url: "/uk/services" }, { name: service.name, url: servicePath(service) }]} />
      <div className={styles.profileTop}>
        <header className={styles.profileHead}>
          <p className={kit.kicker}>{service.category} · {SERVICE_COUNTRIES[service.country]} · {service.region} · {service.city}</p>
          <DisplayTitle as="h1" size="page" title={nameTitle(service.name)} />
          <p className={kit.sub}>{service.summary}</p>
          <div className={styles.badgeRow}><span className={`${styles.badge} ${styles.dot}`}>{connectionLabels[service.connection]}</span></div>
          <div className={kit.actions}>
            {service.phone && <a href={`tel:${service.phone}`} className={kit.btnDark} data-service={service.slug} data-service-action="phone"><Phone size={17} weight="bold" aria-hidden="true" />Зателефонувати <ArrowUpRight /></a>}
            <a href={service.website} target="_blank" rel="noreferrer noopener" className={service.phone ? kit.btnSoft : kit.btnDark} data-service={service.slug} data-service-action="website"><Globe size={17} weight="bold" aria-hidden="true" />Офіційний сайт <ArrowUpRight /></a>
            {directions && <a href={directions} target="_blank" rel="noreferrer noopener" className={kit.btnSoft} data-service={service.slug} data-service-action="directions"><MapTrifold size={17} weight="bold" aria-hidden="true" />Знайти на карті <ArrowUpRight /></a>}
          </div>
        </header>
        <section className={styles.contact} aria-labelledby="service-contact-title">
          <h2 id="service-contact-title" className={styles.contactTitle}>Контакти та запис</h2>
          <dl className={styles.facts}>
            <div><dt>{directions ? "Адреса / місце занять" : "Регіон роботи"}</dt><dd>{serviceLocation(service)}</dd></div>
            {service.phone && <div><dt>Телефон</dt><dd><a href={`tel:${service.phone}`} data-service={service.slug} data-service-action="phone">{service.phoneDisplay}</a></dd></div>}
            {service.email && <div><dt>Email</dt><dd><a href={`mailto:${service.email}`} data-service={service.slug} data-service-action="email">{service.email}</a></dd></div>}
            <div><dt>Графік та домовленість про прийом</dt><dd>{service.hoursNote}</dd></div>
          </dl>
          <p className={styles.contactNote}>{service.locationNote}</p>
          <p className={styles.verified}>{service.ukrainianConnection} Дані звірено з наведеними джерелами <time dateTime={service.checkedAt}>{checkedDate}</time>.</p>
        </section>
      </div>
      <section className={kit.section} aria-labelledby="service-formats-title">
        <SectionHead id="service-formats-title" title={["Послуги", "та формати"]} />
        <div className={styles.formats}>{service.services.map((item) => <div className={styles.format} key={item.title}><h3>{item.title}</h3><p>{item.description}</p><a className={styles.pillSoft} href={item.source} target="_blank" rel="noreferrer noopener">Опис у першоджерелі <ArrowUpRight /></a></div>)}</div>
      </section>
      <section className={kit.section} aria-labelledby="service-inquiry-title">
        <div className={styles.split}>
          <SectionHead id="service-inquiry-title" title={["Що повідомити", "під час запису"]} />
          <div className={styles.stack}>
            <ol className={styles.steps}>{service.inquiryChecklist.map((item) => <li key={item}>{item}</li>)}</ol>
            {service.guide && <ul className={kit.rows}><li><Row href={service.guide.href} icon={<BookOpenText size={19} weight="bold" />} title={service.guide.title} /></li></ul>}
          </div>
        </div>
      </section>
      <section className={kit.section} aria-labelledby="service-faq-title">
        <div className={styles.split}>
          <SectionHead id="service-faq-title" title={["Питання", "перед зверненням"]} />
          <div className={styles.qa}>{faq.map(({ q, a }) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}</div>
        </div>
      </section>
      <div className={styles.invite}><CommunityInvite locale="uk" placement="service-profile-community" context="services" /></div>
      <section className={kit.section} aria-labelledby="service-sources-title">
        <SectionHead id="service-sources-title" title={["Джерела", "та уточнення"]} />
        <ul className={`${kit.chips} ${styles.sources}`}>{service.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer noopener">{source.name} ↗</a></li>)}</ul>
        <p className={styles.note}><Info size={18} weight="bold" aria-hidden="true" /><span>Це інформаційна картка Sweezy. Ми не публікуємо непідтверджених рейтингів, цін або гарантій робіт. Змінилися дані? Напишіть на <a href="mailto:support@sweezy.world">support@sweezy.world</a>.</span></p>
        <div className={kit.actions}><Link href={`/uk/services/country/${SERVICE_COUNTRY_SLUGS[service.country]}`} className={kit.btnDark}>{SERVICE_COUNTRIES[service.country]}: послуги →</Link><Link href="/uk/services" className={kit.btnSoft}>Увесь каталог DACH →</Link></div>
      </section>
    </article>
  </main>;
}
