import Link from "next/link";
import { Info } from "@phosphor-icons/react/dist/ssr";
import { connectionLabels, servicePath, ukrainianServices, SERVICE_COUNTRIES, type UkrainianService } from "../../../data/ukrainian-services";
import { kit, SectionHead } from "../kit/Kit";
import styles from "./services.module.css";

// Explicit roles keep the table semantics when phones restyle the rows as stacked cards.
export function ServiceEvidenceTable({ services = ukrainianServices }: { services?: UkrainianService[] }) {
  return <section className={kit.section} aria-labelledby="service-evidence-title">
    <SectionHead id="service-evidence-title" title={["Де працюють фахівці", "та що підтверджено"]} sub={<>Порівняйте {services.length} сервісів за місцем роботи та опублікованими відомостями. Походження з України саме по собі не підтверджує українську мову прийому.</>} />
    <div className={styles.tableCard} role="region" aria-labelledby="service-evidence-title" tabIndex={0}>
      <table role="table">
        <caption>Регіон, зв’язок з українською спільнотою та джерело кожної картки</caption>
        <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Сервіс</th><th scope="col" role="columnheader">Де працює</th><th scope="col" role="columnheader">Що підтверджено</th><th scope="col" role="columnheader">Джерело та перевірка</th></tr></thead>
        <tbody role="rowgroup">{services.map(service => <tr key={service.slug} id={`service-facts-${service.slug}`} role="row">
          <th scope="row" role="rowheader"><Link href={servicePath(service)}>{service.name}</Link><small>{service.category}</small></th>
          <td role="cell">{service.city}<small>{SERVICE_COUNTRIES[service.country]} · {service.region}</small></td>
          <td role="cell"><strong>{connectionLabels[service.connection]}</strong><p>{service.ukrainianConnection}</p></td>
          <td role="cell">{service.sources[0] ? <a href={service.sources[0].url} target="_blank" rel="noreferrer noopener">{service.sources[0].name} ↗</a> : null}<time dateTime={service.checkedAt}>{service.checkedAt.split("-").reverse().join(".")}</time></td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className={styles.note}><Info size={18} weight="bold" aria-hidden="true" />Картка не є оцінкою якості робіт. Мову спілкування, доступність, вартість та місце зустрічі погодьте з виконавцем. Дата в таблиці стосується перевірки опублікованих відомостей.</p>
  </section>;
}
