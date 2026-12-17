import Link from "next/link";
import { MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { connectionLabels, serviceLocation, servicePath, type ServicePreview } from "../../../data/ukrainian-services";
import { ArrowUpRight } from "../kit/Kit";
import styles from "./services.module.css";

export function ServiceCard({ service }: { service: ServicePreview }) {
  return <article className={styles.card}>
    <div className={styles.cardTop}><span className={styles.cardKicker}>{service.category} · {service.region}</span><span className={styles.cardCountry}>UA / {service.country}</span></div>
    <h3 className={styles.cardTitle}><Link href={servicePath(service)}>{service.name}</Link></h3>
    <p className={styles.cardPlace}><MapPin size={14} weight="bold" aria-hidden="true" />{serviceLocation(service)}</p>
    <p className={styles.cardText}>{service.summary}</p>
    <p className={styles.evidence}>{connectionLabels[service.connection]}</p>
    <div className={styles.cardActions}>
      <Link href={servicePath(service)} className={styles.pillDark}>Контакти й послуги <ArrowUpRight /></Link>
      {service.phone && <a href={`tel:${service.phone}`} className={styles.pillSoft} data-service={service.slug} data-service-action="phone"><Phone size={15} weight="bold" aria-hidden="true" />{service.phoneDisplay}</a>}
    </div>
  </article>;
}
