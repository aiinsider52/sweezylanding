import { CommunityInvite } from "../../../../components/CommunityInvite";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpenText } from "@phosphor-icons/react/dist/ssr";
import { getServiceHub, serviceHubs, servicesInHub } from "../../../../../data/service-hubs";
import { servicePreview, servicePath, SERVICE_COUNTRIES } from "../../../../../data/ukrainian-services";
import { ServiceEvidenceTable } from "../../../../components/services/ServiceEvidenceTable";
import { ServiceDirectory } from "../../../../components/services/ServiceDirectory";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { kit, PageHead, Row, SectionHead, splitTitle } from "../../../../components/kit/Kit";
import styles from "../../../../components/services/services.module.css";

export function generateStaticParams() { return serviceHubs.map(hub => ({ slug: hub.kind, filter: hub.slug })); }
export function generateMetadata({ params }: { params: { slug: string; filter: string } }): Metadata {
  const hub = getServiceHub(params.slug, params.filter);
  if (!hub) return {};
  return { title: `${hub.title} | Sweezy`, description: hub.description, alternates: { canonical: `https://www.sweezy.world/uk/services/${hub.kind}/${hub.slug}` } };
}
/** Put the place ("у Швейцарії", "в Цюриху") on the lime line; otherwise split like other titles. */
function hubTitle(title: string): [string, string] {
  const at = Math.max(title.lastIndexOf(" у "), title.lastIndexOf(" в "));
  return at > 0 ? [title.slice(0, at), title.slice(at + 1)] : splitTitle(title);
}

export default function ServiceHub({ params }: { params: { slug: string; filter: string } }) {
  const hub = getServiceHub(params.slug, params.filter), services = servicesInHub(params.slug, params.filter);
  if (!hub || services.length < 2) notFound();
  return <main className={styles.page} lang="uk"><div className={kit.page}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: hub.title, description: hub.description, url: `https://www.sweezy.world/uk/services/${hub.kind}/${hub.slug}`, mainEntity: { "@type": "ItemList", numberOfItems: services.length, itemListElement: services.map((service, index) => ({ "@type": "ListItem", position: index + 1, name: service.name, url: `https://www.sweezy.world${servicePath(service)}` })) } }} />
    <PageHead kicker={<><Link href="/uk/services" className={styles.kickerLink}>Українські послуги</Link> / {SERVICE_COUNTRIES[hub.country]}</>} title={hubTitle(hub.title)} sub={hub.intro} />
    <section className={kit.section} aria-labelledby="hub-list-title"><SectionHead id="hub-list-title" title={["Контакти", "та формати роботи"]} /><ServiceDirectory services={services.map(servicePreview)} /></section>
    <ServiceEvidenceTable services={services} />
    <section className={kit.section} aria-labelledby="hub-advice-title">
      <div className={styles.split}>
        <SectionHead id="hub-advice-title" title={["Що уточнити", "перед записом"]} />
        <div className={styles.stack}>
          <ul className={styles.steps} data-marker="check">{hub.advice.map(item => <li key={item}>{item}</li>)}</ul>
          <p className={styles.prose}>Контакти та зв’язок з українською спільнотою наведені з джерелами в кожній картці. Наявність у каталозі не є оцінкою якості чи гарантією доступності.</p>
          <ul className={kit.rows}><li><Row href={hub.guide} icon={<BookOpenText size={19} weight="bold" />} title={hub.kind === "country" ? "Бізнес у DACH: куди звертатися" : "Як знайти й обрати фахівця"} /></li></ul>
        </div>
      </div>
    </section>
    <div className={styles.invite}><CommunityInvite locale="uk" placement="service-hub-community" context="services" /></div>
    <div className={`${kit.actions} ${styles.hubActions}`}><Link className={kit.btnDark} href="/uk/services">Усі послуги →</Link><Link className={kit.btnSoft} href="/uk/countries">Послуги й допомога в інших країнах DACH →</Link></div>
  </div></main>;
}
